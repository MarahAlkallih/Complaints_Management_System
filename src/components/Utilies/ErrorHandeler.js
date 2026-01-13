export const handleError = (error) => {
  // 1. مشكلة الشبكة أو عدم وجود response
  if (!error.response) {
    return {
      messages: [
        error.message?.includes("Network")
          ? "خطأ في الاتصال بالشبكة. تحقق من الإنترنت."
          : "حدث خطأ في الاتصال بالسيرفر."
      ],
      errorType: "network",
      title: "خطأ في الاتصال",
    };
  }

  // 2. response موجود
  const status = error.response.status;
  const data = error.response.data || {};

  let messages = [];

  // 3. لو الخطأ 500 → رسالة ثابتة
  if (status >= 500) {
    messages = ["حدث خطأ في السيرفر. يرجى المحاولة لاحقًا."];
  } else {
    // 4. لو الرسالة مصفوفة
    if (Array.isArray(data.message)) {
      messages = data.message;
    } else if (typeof data.message === "string") {
      messages = [data.message];
    } else {
      messages = ["حدث خطأ غير معروف"];
    }
  }

  return {
    messages,
    errorType: data.error || "unknown",
    title: status >= 500 ? "خطأ في السيرفر" : "خطأ في البيانات",
  };
};
