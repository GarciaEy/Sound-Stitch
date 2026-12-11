const express = require("express");
const prisma = require("../prisma");
const stripe = require("../stripe");
const { optionalAuth } = require("../middleware/auth");

const router = express.Router();

const MAX_QUANTITY = 10;

router.post(
  "/create-checkout-session",
  optionalAuth,
  async (req, res, next) => {
    try {
      const items = Array.isArray(req.body.items) ? req.body.items : [];
      if (items.length === 0) {
        return res.status(400).json({ error: "Your bag is empty." });
      }

      const quantities = new Map();
      for (const item of items) {
        const productId = Number(item.productId);
        const quantity = Number(item.quantity);
        if (
          !Number.isInteger(productId) ||
          productId < 1 ||
          !Number.isInteger(quantity) ||
          quantity < 1
        ) {
          return res
            .status(400)
            .json({ error: "Something in your bag isn't valid." });
        }
        quantities.set(productId, (quantities.get(productId) || 0) + quantity);
      }

      const products = await prisma.product.findMany({
        where: { id: { in: [...quantities.keys()] } },
      });

      const lines = [];
      for (const [productId, quantity] of quantities) {
        const product = products.find((p) => p.id === productId);
        if (!product) {
          return res
            .status(400)
            .json({ error: "An item in your bag is no longer in the shop." });
        }
        if (quantity > MAX_QUANTITY) {
          return res.status(400).json({
            error: `You can buy up to ${MAX_QUANTITY} of ${product.name}.`,
          });
        }
        if (quantity > product.stock) {
          return res
            .status(400)
            .json({ error: `Only ${product.stock} of ${product.name} left.` });
        }
        lines.push({ product, quantity });
      }

      let email;
      if (req.user) {
        const user = await prisma.user.findUnique({
          where: { id: req.user.id },
        });
        email = user?.email;
      }

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: lines.map(({ product, quantity }) => ({
          quantity,
          price_data: {
            currency: "usd",
            unit_amount: product.priceCents,
            product_data: { name: product.name },
          },
        })),
        customer_email: email,
        shipping_address_collection: { allowed_countries: ["US"] },
        metadata: {
          userId: req.user ? String(req.user.id) : "",
          items: JSON.stringify(
            lines.map(({ product, quantity }) => [
              product.id,
              quantity,
              product.priceCents,
            ]),
          ),
        },
        success_url: `${process.env.CLIENT_ORIGIN}/order-confirmed?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.CLIENT_ORIGIN}/bag`,
      });

      res.json({ url: session.url });
    } catch (err) {
      next(err);
    }
  },
);

router.post("/checkout/confirm", optionalAuth, async (req, res, next) => {
  try {
    const sessionId = req.body.sessionId;
    if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
      return res.status(400).json({ error: "Invalid checkout session." });
    }

    const existing = await findOrder(sessionId);
    if (existing) {
      if (!canSee(existing.userId, req)) {
        return res
          .status(403)
          .json({ error: "This order belongs to a different account." });
      }
      return res.json({ order: existing });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const ownerId = session.metadata.userId
      ? Number(session.metadata.userId)
      : null;

    if (!canSee(ownerId, req)) {
      return res
        .status(403)
        .json({ error: "This order belongs to a different account." });
    }
    if (session.payment_status !== "paid") {
      return res.status(402).json({ error: "Payment has not been completed." });
    }

    const purchased = JSON.parse(session.metadata.items);

    try {
      await prisma.$transaction([
        prisma.order.create({
          data: {
            userId: ownerId,
            email:
              session.customer_details?.email || session.customer_email || "",
            totalCents: session.amount_total,
            status: "PAID",
            stripeSessionId: session.id,
            items: {
              create: purchased.map(([productId, quantity, priceCents]) => ({
                productId,
                quantity,
                unitPriceCents: priceCents,
              })),
            },
          },
        }),
        ...purchased.map(([productId, quantity]) =>
          prisma.product.update({
            where: { id: productId },
            data: { stock: { decrement: quantity } },
          }),
        ),
      ]);
    } catch (err) {
      if (err.code !== "P2002") throw err;
    }

    res.status(201).json({ order: await findOrder(sessionId) });
  } catch (err) {
    next(err);
  }
});

function canSee(ownerId, req) {
  return ownerId === null || (req.user && req.user.id === ownerId);
}

function findOrder(stripeSessionId) {
  return prisma.order.findUnique({
    where: { stripeSessionId },
    include: { items: { include: { product: true } } },
  });
}

module.exports = router;
