export const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export const openRazorpayCheckout = async ({
  keyId,
  razorpayOrderId,
  amount,
  currency = "INR",
  name = "SM ENTERPRISE",
  description = "Order Payment",
  prefill = {},
  onSuccess,
  onFailed,
  onDismiss,
}) => {
  const ready = await loadRazorpayScript();
  if (!ready) {
    throw new Error("Razorpay Checkout SDK failed to load. Check your internet connection.");
  }

  const rzp = new window.Razorpay({
    key: keyId,
    amount,
    currency,
    name,
    description,
    order_id: razorpayOrderId,
    prefill: {
      name: prefill.name || "",
      email: prefill.email || "",
      contact: prefill.contact || "",
    },
    theme: {
      color: "#08162b",
    },
    handler: (response) => {
      if (onSuccess) onSuccess(response);
    },
    modal: {
      ondismiss: () => {
        if (onDismiss) onDismiss();
      },
    },
  });

  rzp.on("payment.failed", (response) => {
    if (onFailed) onFailed(response);
  });

  rzp.open();
  return rzp;
};
