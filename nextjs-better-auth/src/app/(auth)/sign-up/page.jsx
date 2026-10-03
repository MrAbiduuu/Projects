"use client";
import React from "react";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { signIn, signUp } from "@/lib/auth-client";
import { error } from "next/dist/build/output/log";

const SignUpPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    // Convert FormData to plain object
    console.log(data);
    const { data: resData, password } = await signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    });
    console.log("After Sign Up", resData, error);
  };

  const handleGoogleSignIn = async () => {
    const resData = await signIn.social({
      provider: "google",
    });
    console.log("After Google Sign In", resData);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Sign up here</h1>
          <p className="mt-2 text-sm text-gray-400">
            Create your account to get started
          </p>
        </div>

        <Form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label className="mb-1 text-sm font-medium text-gray-200">
              Name
            </Label>
            <Input
              className="rounded-lg border border-gray-700 bg-gray-800 text-white"
              placeholder="John Doe"
            />
            <FieldError />
          </TextField>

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
            <Input
              className="rounded-lg border border-gray-700 bg-gray-800 text-white"
              placeholder="Enter your password"
            />
            <Description className="mt-1 text-xs text-gray-500">
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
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

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-800"></div>
          <p className="text-sm text-gray-500">Or</p>
          <div className="h-px flex-1 bg-gray-800"></div>
        </div>

        <Button
          onClick={handleGoogleSignIn}
          className="w-full rounded-lg border border-gray-700 bg-white font-semibold text-gray-900 transition hover:bg-gray-200"
        >
          Sign Up with Google
        </Button>
      </div>
    </div>
  );
};

export default SignUpPage;
