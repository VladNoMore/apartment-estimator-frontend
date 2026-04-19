import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email ??
    "your email";

  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(600);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  const onChange = (i: number, v: string) => {
    const next = v.replace(/\D/g, "").slice(0, 1);
    const newDigits = [...digits];
    newDigits[i] = next;
    setDigits(newDigits);
    if (next && i < 5) inputs.current[i + 1]?.focus();
  };

  const onSubmit = async () => {
    const code = digits.join("");
    if (code.length !== 6) return;
    console.log("verifying", code);
    navigate("/login");
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex items-center justify-center px-5 py-16">
      <div className="bg-white p-10 rounded-xl border border-slate-200 w-full max-w-lg shadow-sm text-center">
        <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
          ✉️
        </div>
        <h2 className="text-2xl font-bold mb-2">Check your email</h2>
        <p className="text-slate-600 text-sm mb-1">
          We have sent a six-digit verification code to
        </p>
        <p className="text-brand-800 font-semibold text-sm mb-7">{email}</p>

        <div className="flex gap-2.5 justify-center mb-4">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={d}
              onChange={(e) => onChange(i, e.target.value)}
              maxLength={1}
              inputMode="numeric"
              className="w-12 h-14 border border-slate-300 rounded-lg text-center text-xl font-semibold outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            />
          ))}
        </div>

        <p className="text-slate-500 text-xs mb-5">
          Code expires in {mm}:{ss}
        </p>

        <button
          onClick={onSubmit}
          disabled={digits.join("").length !== 6}
          className="w-full py-3 bg-brand-600 text-white rounded-md font-semibold text-sm hover:bg-brand-700 disabled:opacity-60"
        >
          Verify email
        </button>

        <p className="mt-5 text-slate-600 text-sm">
          Did not receive the email?{" "}
          <button
            type="button"
            onClick={() => setSecondsLeft(600)}
            className="text-brand-600 font-medium"
          >
            Resend code
          </button>
        </p>
      </div>
    </div>
  );
}
