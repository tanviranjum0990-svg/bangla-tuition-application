"use client";

import React, { useState } from "react";
import {
  Card,
  Tabs,
  TextField,
  Label,
  Input,
  InputGroup,
  Button,
  Link,
  Checkbox,
  FieldError,
} from "@heroui/react";

export default function RegisterForm() {
  const [role, setRole] = useState("student"); // "student" | "admin"
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    studentId: "",
    department: "",
    adminCode: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleRoleChange = (key) => {
    const nextRole = String(key);
    setRole(nextRole);
    setError("");
    setFormData({
      fullName: "",
      email: "",
      studentId: "",
      department: "",
      adminCode: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleFieldChange = (field) => (e) => {
    setError("");
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreed) {
      setError("Please accept the terms and conditions.");
      return;
    }

    const payload =
      role === "student"
        ? {
            role: "student",
            fullName: formData.fullName,
            email: formData.email,
            studentId: formData.studentId,
            department: formData.department,
            password: formData.password,
          }
        : {
            role: "admin",
            fullName: formData.fullName,
            email: formData.email,
            adminCode: formData.adminCode,
            password: formData.password,
          };

    console.log("Registration Payload:", payload);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-default-100 px-4 py-8">
      <Card className="w-full max-w-md p-6 shadow-lg">
        <Card.Header className="flex flex-col items-center gap-1 pb-4 text-center">
          <h1 className="text-2xl font-bold">
            {role === "student" ? "Student Registration" : "Admin Registration"}
          </h1>
          <p className="text-sm text-default-500">
            {role === "student"
              ? "Create your student account to access courses and records"
              : "Create an administrator account with an invite or security code"}
          </p>
        </Card.Header>

        <Card.Content className="flex flex-col gap-5">
          <Tabs
            selectedKey={role}
            onSelectionChange={handleRoleChange}
            aria-label="Registration Role"
          >
            <Tabs.ListContainer>
              <Tabs.List className="grid w-full grid-cols-2">
                <Tabs.Tab id="student">
                  Student
                  <Tabs.Indicator />
                </Tabs.Tab>
                <Tabs.Tab id="admin">
                  Admin
                  <Tabs.Indicator />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <TextField isRequired>
              <Label>Full Name</Label>
              <Input
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleFieldChange("fullName")}
              />
            </TextField>

            <TextField isRequired>
              <Label>{role === "student" ? "Student Email" : "Admin Email"}</Label>
              <Input
                type="email"
                placeholder={
                  role === "student" ? "student@edu.com" : "admin@edu.com"
                }
                value={formData.email}
                onChange={handleFieldChange("email")}
              />
            </TextField>

            {role === "student" ? (
              <>
                <TextField isRequired>
                  <Label>Student ID</Label>
                  <Input
                    placeholder="e.g., STU-2026-001"
                    value={formData.studentId}
                    onChange={handleFieldChange("studentId")}
                  />
                </TextField>

                <TextField isRequired>
                  <Label>Department / Batch</Label>
                  <Input
                    placeholder="e.g., CSE - Batch 2026"
                    value={formData.department}
                    onChange={handleFieldChange("department")}
                  />
                </TextField>
              </>
            ) : (
              <TextField isRequired>
                <Label>Admin Invite / Security Code</Label>
                <Input
                  placeholder="Enter authorization code"
                  value={formData.adminCode}
                  onChange={handleFieldChange("adminCode")}
                />
              </TextField>
            )}

            <TextField isRequired>
              <Label>Password</Label>
              <InputGroup>
                <InputGroup.Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleFieldChange("password")}
                />
                <InputGroup.Suffix>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-xs font-medium text-default-500 hover:text-default-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField isRequired isInvalid={Boolean(error)}>
              <Label>Confirm Password</Label>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleFieldChange("confirmPassword")}
              />
              {error && <FieldError>{error}</FieldError>}
            </TextField>

            <Checkbox
              isSelected={agreed}
              onChange={(isSelected) => {
                setAgreed(isSelected);
                setError("");
              }}
            >
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              <Checkbox.Content>
                <Label className="text-xs">
                  I agree to the Terms & Privacy Policy
                </Label>
              </Checkbox.Content>
            </Checkbox>

            <Button type="submit" className="w-full font-semibold mt-1">
              Register as {role === "student" ? "Student" : "Admin"}
            </Button>

            <p className="text-sm text-default-500 text-center mt-1">
              Already have an account? <Link href="/login">Sign in</Link>
            </p>
          </form>
        </Card.Content>
      </Card>
    </div>
  );
}