"use client";

import { useParams } from "next/navigation";
export default function usePageId() {
  const params = useParams();
  return params.id;
}
