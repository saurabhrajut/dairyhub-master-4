export async function createRazorpayOrder(amount: number): Promise<{ success: boolean; order?: any; error?: string }> {
  try {
    const res = await fetch("/api/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, error: data?.error || `Failed with status ${res.status}` };
    }
    const data = await res.json();
    return { success: true, order: data.order };
  } catch (err: any) {
    return { success: false, error: err?.message || "Network error" };
  }
}

export async function ensureRazorpayScript(): Promise<void> {
  if (typeof window === "undefined") return;
  if ((window as any).Razorpay) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay script"));
    document.body.appendChild(script);
  });
}

