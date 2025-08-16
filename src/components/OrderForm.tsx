"use client";

import {
  useState,
  useMemo,
  useEffect,
  ChangeEvent,
  FormEvent,
  Fragment,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  XMarkIcon,
  MinusIcon,
  PlusIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  TruckIcon,
  CreditCardIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";

/* ─────────────── Types ─────────────── */
type Lang = "en" | "mr";

interface FormData {
  name: string;
  phone: string;
  email: string;
  street: string;
  landmark: string;
  city: string;
  taluka: string;
  district: string;
  state: string;
  pincode: string;
  qty: number;
  payment: "COD" | "UPI" | "Card" | "Wallet";
}

interface OrderFormProps {
  product: string;
  image: string;
  price?: number;
  originalPrice?: number;
  weight?: string;
  isOpen: boolean;
  onClose: () => void;
}

/* ─────────────── I18n Labels ─────────────── */
const T = {
  en: {
    checkout: "Checkout",
    inStock: "In stock",
    deliveryAddress: "Address",
    paymentMethod: "Payment",
    freeDelivery: "Free delivery on orders above ₹499",
    orderSummary: "Order Summary",
    price: "Price",
    item: "item",
    items: "items",
    total: "Total",
    placeOrder: "Place Order",
    processing: "Processing...",
    success: "Order Placed Successfully! 🎉",
    thanks: "Thank you for your order!",
    continue: "Continue Shopping",
    /* form errors */
    nameReq: "Name required",
    phoneValid: "Valid 10-digit mobile",
    emailValid: "Valid email",
    addrReq: "Address required",
    cityReq: "City required",
    distReq: "District required",
    stateReq: "State required",
    pinValid: "Valid 6-digit pincode",
  },
  mr: {
    checkout: "चेकआऊट",
    inStock: "स्टॉकमध्ये",
    deliveryAddress: "पत्ता",
    paymentMethod: "पेमेंट",
    freeDelivery: "₹४९९ वर मोफत डिलिव्हरी",
    orderSummary: "ऑर्डर सारांश",
    price: "किंमत",
    item: "वस्तू",
    items: "वस्तू",
    total: "एकूण",
    placeOrder: "ऑर्डर द्या",
    processing: "प्रक्रिया...",
    success: "ऑर्डर यशस्वी! 🎉",
    thanks: "आपल्या ऑर्डरसाठी धन्यवाद!",
    continue: "खरेदी सुरू ठेवा",
    /* form errors */
    nameReq: "नाव आवश्यक",
    phoneValid: "वैध १० अंकी मोबाइल",
    emailValid: "वैध ईमेल",
    addrReq: "पत्ता आवश्यक",
    cityReq: "शहर आवश्यक",
    distReq: "जिल्हा आवश्यक",
    stateReq: "राज्य आवश्यक",
    pinValid: "वैध ६ अंकी पिनकोड",
  },
} satisfies Record<Lang, Record<string, string>>;

/* ─────────────── Design Tokens ─────────────── */
const amber = {
  ring: "ring-amber-500",
  focus: "focus:ring-amber-500",
  bg: "bg-amber-600",
  bgHover: "hover:bg-amber-700",
};

/* ─────────────── Component ─────────────── */
export default function OrderForm({
  product,
  image,
  price = 350,
  originalPrice = 350,
  weight = "500 g",
  isOpen,
  onClose,
}: OrderFormProps) {
  /* state */
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    street: "",
    landmark: "",
    city: "",
    taluka: "",
    district: "",
    state: "",
    pincode: "",
    qty: 1,
    payment: "COD",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );
  const [step, setStep] = useState<"addr" | "pay">("addr");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /* Simplified price calc */
  const breakdown = useMemo(() => {
    const total = price * form.qty;
    return { total };
  }, [form.qty, price]);

  /* handlers */
  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "qty" ? +value : value }));
    if (errors[name as keyof FormData])
      setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = t.nameReq;
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = t.phoneValid;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = t.emailValid;
    if (!form.street.trim()) e.street = t.addrReq;
    if (!form.city.trim()) e.city = t.cityReq;
    if (!form.district.trim()) e.district = t.distReq;
    if (!form.state) e.state = t.stateReq;
    if (!/^[1-9]\d{5}$/.test(form.pincode)) e.pincode = t.pinValid;
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return setStep("addr");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
  };

  const close = () => {
    if (loading) return;
    onClose();
    setTimeout(() => {
      setSuccess(false);
      setStep("addr");
      setForm((f) => ({ ...f, qty: 1 }));
      setErrors({});
    }, 200);
  };

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  /* ─────────────── UI helpers ─────────────── */
  const QuantityCounter = () => (
    <div className="flex items-center border rounded-md bg-white dark:bg-gray-800">
      <button
        onClick={() => setForm((f) => ({ ...f, qty: Math.max(1, f.qty - 1) }))}
        className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors"
        disabled={form.qty === 1}
        type="button"
      >
        <MinusIcon className="w-4 h-4" />
      </button>
      <span className="w-10 sm:w-8 text-center text-sm border-x dark:border-gray-600">
        {form.qty}
      </span>
      <button
        onClick={() => setForm((f) => ({ ...f, qty: Math.min(10, f.qty + 1) }))}
        className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors"
        disabled={form.qty === 10}
        type="button"
      >
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>
  );

  const ProductCard = () => (
    <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white dark:bg-gray-800 border rounded-lg card">
      <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
        <Image
          src={image}
          alt={product}
          fill
          className="object-contain p-1"
          sizes="(max-width: 640px) 48px, 64px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm sm:text-base font-semibold truncate">
          {product}
        </h3>
        <p className="text-xs text-gray-500">{weight}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-sm sm:text-base">₹{price}</span>
          {originalPrice > price && (
            <span className="text-xs line-through text-gray-400">
              ₹{originalPrice}
            </span>
          )}
          <span className="text-xs text-green-600">{t.inStock}</span>
        </div>
      </div>
      <div className="flex-shrink-0">
        <QuantityCounter />
      </div>
    </div>
  );

  const TabBtn = ({
    id,
    Icon,
    label,
  }: {
    id: "addr" | "pay";
    Icon: typeof HomeIcon;
    label: string;
  }) => (
    <button
      type="button"
      onClick={() => setStep(id)}
      className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 rounded-md py-2 px-2 text-xs sm:text-sm font-medium transition-colors ${
        step === id
          ? `${amber.bg} text-white shadow`
          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
      }`}
    >
      <Icon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );

  /* ─────────────── RENDER ─────────────── */
  return (
    <AnimatePresence>
      {isOpen && (
        /* 🔥 RESPONSIVE CONTAINER */
        <div className="fixed inset-0 z-[120] flex items-start sm:items-center justify-center p-2 sm:p-4 pt-header overflow-y-auto">
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={close}
          />

          {/* 🔥 RESPONSIVE MODAL */}
          <motion.form
            onSubmit={submit}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full 
              max-w-sm xs:max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl
              max-h-[95vh] sm:max-h-[90vh] lg:max-h-[85vh] 
              overflow-hidden rounded-xl sm:rounded-2xl 
              shadow-2xl glass-header flex flex-col my-2 sm:my-0"
          >
            {/* 🔥 RESPONSIVE HEADER */}
            <div className="flex items-center justify-between px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-amber-100 dark:border-amber-800/40">
              <h2 className="text-base sm:text-lg lg:text-xl font-bold truncate">
                {t.checkout}
              </h2>

              {/* lang + close */}
              <div className="flex gap-1 sm:gap-2 flex-shrink-0">
                {(["en", "mr"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full text-xs font-bold ${
                      lang === l
                        ? amber.bg
                        : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                    } flex items-center justify-center text-white transition-colors`}
                  >
                    {l === "en" ? "EN" : "मर"}
                  </button>
                ))}
                <button
                  onClick={close}
                  type="button"
                  className="w-6 h-6 sm:w-8 sm:h-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
                >
                  <XMarkIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            {/* success view */}
            {success ? (
              <div className="p-6 sm:p-8 lg:p-10 text-center space-y-4 sm:space-y-6 overflow-auto">
                <CheckCircleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-green-500 mx-auto" />
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold">
                  {t.success}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                  {t.thanks}
                </p>
                <button
                  onClick={close}
                  type="button"
                  className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-white ${amber.bg} ${amber.bgHover} text-sm sm:text-base transition-colors`}
                >
                  {t.continue}
                </button>
              </div>
            ) : (
              <Fragment>
                {/* 🔥 RESPONSIVE BODY */}
                <div
                  className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 
                  grid gap-4 sm:gap-6 
                  grid-cols-1 lg:grid-cols-2
                "
                >
                  {/* LEFT column */}
                  <div className="space-y-4 sm:space-y-6 lg:order-1">
                    <ProductCard />

                    {/* 🔥 RESPONSIVE TABS */}
                    <div className="flex gap-1 sm:gap-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                      <TabBtn
                        id="addr"
                        Icon={HomeIcon}
                        label={t.deliveryAddress}
                      />
                      <TabBtn
                        id="pay"
                        Icon={CreditCardIcon}
                        label={t.paymentMethod}
                      />
                    </div>

                    {/* 🔥 RESPONSIVE FORM CONTENT */}
                    {step === "addr" ? (
                      <div className="space-y-3">
                        {[
                          { name: "name", placeholder: "Full name" },
                          { name: "phone", placeholder: "10-digit mobile" },
                          { name: "street", placeholder: "House / Street" },
                          { name: "city", placeholder: "City" },
                          { name: "district", placeholder: "District" },
                          { name: "pincode", placeholder: "6-digit pincode" },
                        ].map(({ name, placeholder }) => (
                          <input
                            key={name}
                            name={name}
                            placeholder={placeholder}
                            value={form[name as keyof FormData] as string}
                            onChange={change}
                            className={`input-field text-sm sm:text-base ${
                              errors[name as keyof FormData]
                                ? "border-red-400"
                                : amber.focus
                            }`}
                          />
                        ))}

                        {Object.values(errors).map(
                          (e) =>
                            e && (
                              <p key={e} className="text-xs text-red-500">
                                {e}
                              </p>
                            ),
                        )}

                        <div className="flex items-center gap-2 text-xs sm:text-sm text-blue-600 dark:text-blue-400">
                          <TruckIcon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span>{t.freeDelivery}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 sm:space-y-4">
                        {[
                          { id: "COD", label: "Cash on Delivery", icon: "💰" },
                          { id: "UPI", label: "UPI", icon: "📱" },
                          { id: "Card", label: "Card", icon: "💳" },
                          { id: "Wallet", label: "Wallets", icon: "👛" },
                        ].map((m) => (
                          <label
                            key={m.id}
                            className={`flex items-center gap-3 sm:gap-4 border-2 p-3 rounded-lg cursor-pointer transition ${
                              form.payment === m.id
                                ? "border-amber-500 bg-amber-50 dark:bg-amber-900/10"
                                : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                            }`}
                          >
                            <input
                              type="radio"
                              name="payment"
                              value={m.id}
                              checked={form.payment === m.id}
                              onChange={change}
                              className="sr-only"
                            />
                            <span className="text-xl sm:text-2xl">
                              {m.icon}
                            </span>
                            <span className="flex-1 text-sm sm:text-base">
                              {m.label}
                            </span>
                            {form.payment === m.id && (
                              <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                            )}
                          </label>
                        ))}

                        <div className="flex items-center gap-2 text-xs sm:text-sm text-green-700 dark:text-green-400">
                          <ShieldCheckIcon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span>100% Secure</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 🔥 RIGHT COLUMN - RESPONSIVE ORDER SUMMARY */}
                  <div className="space-y-4 lg:sticky lg:top-6 lg:self-start lg:order-2">
                    <div className="border p-3 sm:p-4 rounded-lg bg-white dark:bg-gray-800 space-y-3 text-sm card">
                      <h4 className="font-semibold text-sm sm:text-base lg:text-lg">
                        {t.orderSummary}
                      </h4>

                      {/* Price row */}
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs sm:text-sm">
                          {t.price} ({form.qty}{" "}
                          {form.qty > 1 ? t.items : t.item})
                        </span>
                        <span className="text-sm sm:text-base font-medium">
                          ₹{price * form.qty}
                        </span>
                      </div>

                      <hr className="border-gray-200 dark:border-gray-600" />

                      {/* Total row */}
                      <div className="flex justify-between items-center gap-2 font-bold text-amber-700 dark:text-amber-400">
                        <span className="text-base sm:text-lg">{t.total}</span>
                        <span className="text-lg sm:text-xl">
                          ₹{breakdown.total}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 🔥 RESPONSIVE FOOTER */}
                <div className="p-3 sm:p-4 lg:p-6 border-t bg-gray-50 dark:bg-gray-900/40">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition text-sm sm:text-base ${
                      loading ? "bg-gray-400" : `${amber.bg} ${amber.bgHover}`
                    }`}
                  >
                    {loading && (
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 animate-spin"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />
                        <path
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          className="opacity-75"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                    <span>{loading ? t.processing : t.placeOrder}</span>
                  </button>
                </div>
              </Fragment>
            )}
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
}
