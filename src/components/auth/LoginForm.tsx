"use client";

import Input from "../ui/Input";
import { Button } from "../ui/Button";
import Link from "next/link";
import Toggle from "../ui/Toggle";

interface LoginFormProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  customerId: string;
  setCustomerId: (value: string) => void;
  loading: boolean;
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
  error?: string | null;
}

const LoginForm = ({
  onSubmit,
  customerId,
  setCustomerId,
  loading,
  rememberMe,
  setRememberMe,
  error,
}: LoginFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="customer_id" className="block text-sm text-white">
          Customer ID
        </label>
        <Input
          id="customer_id"
          type="text"
          placeholder="Masukkan Customer ID Anda"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
          disabled={loading}
          className="bg-white"
        />
      </div>

      {error && (
        <p className="text-red-300 text-sm font-medium bg-red-900/30 border border-red-400/40 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between">
        <label className="flex items-center space-x-2 cursor-pointer">
          <Toggle
            checked={rememberMe}
            onCheckedChange={setRememberMe}
          />
          <span className="text-sm font-medium text-white">Ingat saya</span>
        </label>
      </div>

      <Button
        type="submit"
        className="w-full py-5 mt-2"
        disabled={loading || !customerId.trim()}
      >
        {loading ? "Memproses..." : "Masuk"}
      </Button>

      <div className="text-center mt-4 text-[13px] sm:text-sm text-white/70">
        Belum punya akun?{" "}
        <Link
          href="/register"
          className="text-white hover:underline font-semibold"
        >
          Daftar sekarang
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;