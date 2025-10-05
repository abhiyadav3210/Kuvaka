import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { otpSchema } from "@/lib/validations/schemas";
import { loginSuccess, setLoading } from "@/lib/redux/slices/authSlice";
import { addToast } from "@/lib/redux/slices/uiSlice";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const OTPForm = ({ phoneNumber, onBack }) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(otpSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    dispatch(setLoading(true));

    // Simulate OTP verification
    setTimeout(() => {
      if (data.otp === "123456") {
        const userData = {
          id: Date.now().toString(),
          phoneNumber,
          name: `User ${phoneNumber.slice(-4)}`,
        };

        dispatch(loginSuccess(userData));
        localStorage.setItem("user", JSON.stringify(userData));
        dispatch(
          addToast({
            type: "success",
            message: "Login successful!",
          })
        );
      } else {
        dispatch(
          addToast({
            type: "error",
            message: "Invalid OTP. Please try again.",
          })
        );
      }

      setIsLoading(false);
      dispatch(setLoading(false));
    }, 1500);
  };

  const resendOTP = () => {
    dispatch(
      addToast({
        type: "success",
        message: "OTP resent successfully!",
      })
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          We've sent a 6-digit OTP to {phoneNumber}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
          For demo purposes, use OTP: <strong>123456</strong>
        </p>
      </div>

      <Input
        label="Enter OTP"
        {...register("otp")}
        placeholder="Enter 6-digit OTP"
        maxLength={6}
        error={errors.otp?.message}
        className="text-center text-lg tracking-widest"
      />

      <div className="flex space-x-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onBack}
          className="flex-1"
        >
          Back
        </Button>
        <Button type="submit" loading={isLoading} className="flex-1">
          Verify OTP
        </Button>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={resendOTP}
          className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          Resend OTP
        </button>
      </div>
    </form>
  );
};

export default OTPForm;
