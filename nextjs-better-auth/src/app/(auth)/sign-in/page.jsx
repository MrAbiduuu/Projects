"use client";

import { Eye, EyeSlash } from "@gravity-ui/icons";

import { signIn } from "@/lib/auth-client";

import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  InputGroup,
  Label,
  TextField,
} from "@heroui/react";

import { error } from "next/dist/build/output/log";

import { useState } from "react";

const SignInPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    console.log("Form Data", data);

    const { data: resData, password } = await signIn.email({
      email: data.email,
      password: data.password,
      rememberMe: true,
      callbackURL: "/",
    });

    console.log("After Submit", resData, error);
  };

  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Sign In here</h1>

          <p className="mt-2 text-sm text-gray-400">
            Welcome back! Sign in to continue
          </p>
        </div>

        <Form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label className="mb-1 text-sm font-medium text-gray-200">
              Email
            </Label>

            <Input
              className="rounded-lg border border-gray-700 bg-gray-800 text-white"
              placeholder="john@example.com"
            />

            <FieldError />
          </TextField>

          <TextField
            isRequired
            minLength={8}
            className="w-full"
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }

              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }

              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }

              return null;
            }}
          >
            <Label className="mb-1 text-sm font-medium text-gray-200">
              Password
            </Label>

            <FieldError />

            <InputGroup className="w-full">
              <InputGroup.Input
                className="w-full rounded-lg border border-gray-700 bg-gray-800 text-white"
                type={isVisible ? "text" : "password"}
              />

              <InputGroup.Suffix className="pe-0">
                <Button
                  isIconOnly
                  aria-label={isVisible ? "Hide password" : "Show password"}
                  size="sm"
                  variant="ghost"
                  className="text-gray-400 hover:text-white"
                  onPress={() => setIsVisible(!isVisible)}
                >
                  {isVisible ? (
                    <Eye className="size-4" />
                  ) : (
                    <EyeSlash className="size-4" />
                  )}
                </Button>
              </InputGroup.Suffix>
            </InputGroup>

            <Description className="mt-1 text-xs text-gray-500">
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
          </TextField>

          <div className="mt-2 flex gap-3">
            <Button
              type="submit"
              className="flex-1 rounded-lg bg-blue-600 font-semibold text-white transition hover:bg-blue-700"
            >
              Submit
            </Button>

            <Button
              type="reset"
              variant="secondary"
              className="rounded-lg border border-gray-700 bg-gray-800 px-6 text-gray-200 transition hover:bg-gray-700"
            >
              Reset
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SignInPage;
