import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { aurora } from "../Conpunant/auroraBus";
import { glassHandOff } from "../utils/glassHandOff";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, type LoginSchemaType } from "../schema/auth.schema";
import axios from "axios";
import { TokenContext } from "../Context/TokenContext";
import AuthField from "../Conpunant/Authfield";
import toast from "react-hot-toast";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const submitRef = useRef<HTMLButtonElement | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { setToken } = useContext(TokenContext);

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
    mode: "onChange",
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  function handleLogin(data: LoginSchemaType) {
    setIsLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((response) => {
        if (response.data.success) {
          toast.success(response.data.message);
        }
        localStorage.setItem("token", response.data.data.token);
        setToken(response.data.data.token);
        // The way into the app: the glass band crosses the screen and the feed
        // is what it reveals.
        glassHandOff(submitRef.current, () => navigate("/"));
      })
      .catch((error) => {
        setErrorMessage(
          error.response?.data?.message || "An error occurred during sign in.",
        );
        // A rejected sign-in drops the sky: the scene answers the failure too.
        aurora.emit("error");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div>
      <h2 className="font-display text-2xl text-ink">Welcome back</h2>
      <p className="mt-1 text-sm text-muted">Sign in to see what your people are sharing.</p>

      {errorMessage && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[var(--like)] bg-[var(--like-soft)] px-4 py-3 text-sm text-[var(--like)]"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(handleLogin)} className="mt-6 space-y-4">
        <AuthField
          id="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register("email")}
        />

        <AuthField
          id="password"
          type={showPassword ? "text" : "password"}
          label="Password"
          placeholder="Your password"
          icon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          right={
            <button
              type="button"
              className="field-right"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          }
          {...register("password")}
        />

        <button ref={submitRef} disabled={isLoading} type="submit" className="btn-primary group w-full">
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        New here?{" "}
        <button
          type="button"
          onClick={() => navigate("/signup")}
          className="font-semibold text-brand underline-offset-2 hover:underline"
        >
          Create an account
        </button>
      </p>
    </div>
  );
}
