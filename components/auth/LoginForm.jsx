"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { phoneSchema } from "@/lib/validations/schemas";
import {
  setLoading,
  setOtpSent,
  setPhoneNumber,
} from "@/lib/redux/slices/authSlice";
import { addToast } from "@/lib/redux/slices/uiSlice";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const LoginForm = ({ onOtpSent }) => {
  const [countries, setCountries] = useState([]);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      countryCode: "+91",
      phoneNumber: "",
    },
  });

  useEffect(() => {
    // Fetch countries from REST Countries API
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,idd,cca2"
        );
        const data = await response.json();

        // Create a Map to handle duplicate country codes and use country code + country name for uniqueness
        const countryMap = new Map();

        data
          .filter((country) => country.idd?.root)
          .forEach((country) => {
            const code = country.idd.root + (country.idd.suffixes?.[0] || "");
            const name = country.name.common;
            const cca2 = country.cca2; // ISO country code for uniqueness

            // Create unique identifier using country code + country name
            const uniqueKey = `${code}-${name}`;

            if (!countryMap.has(uniqueKey)) {
              countryMap.set(uniqueKey, {
                name,
                code,
                cca2,
                uniqueKey,
              });
            }
          });

        // Convert Map to array and sort by name
        const uniqueCountries = Array.from(countryMap.values()).sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        setCountries(uniqueCountries);
      } catch (error) {
        console.error("Failed to fetch countries:", error);
        // Fallback to predefined countries with unique keys
        setCountries([
          { name: "India", code: "+91", uniqueKey: "+91-India" },
          { name: "United States", code: "+1", uniqueKey: "+1-United States" },
          { name: "Canada", code: "+1", uniqueKey: "+1-Canada" },
          {
            name: "United Kingdom",
            code: "+44",
            uniqueKey: "+44-United Kingdom",
          },
          { name: "Australia", code: "+61", uniqueKey: "+61-Australia" },
          { name: "Germany", code: "+49", uniqueKey: "+49-Germany" },
          { name: "France", code: "+33", uniqueKey: "+33-France" },
          { name: "Japan", code: "+81", uniqueKey: "+81-Japan" },
          { name: "South Korea", code: "+82", uniqueKey: "+82-South Korea" },
          { name: "China", code: "+86", uniqueKey: "+86-China" },
        ]);
      }
    };

    fetchCountries();
  }, []);

  const onSubmit = async (data) => {
    dispatch(setLoading(true));

    // Simulate OTP sending
    setTimeout(() => {
      dispatch(setPhoneNumber(`${data.countryCode}${data.phoneNumber}`));
      dispatch(setOtpSent(true));
      dispatch(setLoading(false));
      dispatch(
        addToast({
          type: "success",
          message: "OTP sent successfully!",
        })
      );
      onOtpSent();
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Country
          </label>
          <select
            {...register("countryCode")}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-dark-200 dark:border-dark-300 dark:text-white"
          >
            {countries.map((country) => (
              <option
                key={country.uniqueKey || `${country.code}-${country.name}`}
                value={country.code}
              >
                {country.name} ({country.code})
              </option>
            ))}
          </select>
          {errors.countryCode && (
            <p className="text-sm text-red-600 mt-1">
              {errors.countryCode.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Phone Number"
            {...register("phoneNumber")}
            placeholder="Enter your phone number"
            error={errors.phoneNumber?.message}
          />
        </div>
      </div>

      <Button type="submit" className="w-full" loading={false}>
        Send OTP
      </Button>
    </form>
  );
};

export default LoginForm;
