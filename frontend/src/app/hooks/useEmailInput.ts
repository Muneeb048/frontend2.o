// /hooks/useEmailInput.ts

"use client";
import { useState, useCallback } from "react";
import { EmailState } from "../types/form";

const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\.,;:\s@"]+\.)+[^<>()[\]\.,;:\s@"]{2,})$/i;

export default function useEmailInput(initial = "") {
  const [state, setState] = useState<EmailState>({
    value: initial,
    touched: false,
    valid: emailRegex.test(initial),
  });

  const onChange = useCallback((v: string) => {
    setState((s) => ({
      ...s,
      value: v,
      valid: emailRegex.test(v),
    }));
  }, []);

  const onBlur = useCallback(() => {
    setState((s) => ({ ...s, touched: true }));
  }, []);

  const reset = useCallback(() => {
    setState({ value: "", touched: false, valid: false });
  }, []);

  return {
    value: state.value,
    touched: state.touched,
    valid: state.valid,
    onChange,
    onBlur,
    reset,
  };
}
