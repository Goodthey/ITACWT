"use client";
import { AppDispatch, RootState } from "@/store";
import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";

export default function ProductsPage() {
  const products = useSelector((state: RootState) => state.products.items);
  const dispatch = useDispatch<AppDispatch>();

  return <div>ProductsPage</div>;
}
