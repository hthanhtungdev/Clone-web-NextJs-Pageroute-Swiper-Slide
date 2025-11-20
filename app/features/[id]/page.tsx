"use client";

import usePageId from "@/app/hooks/usePageId";

export default function FeatureDetailPage() {
  const id = usePageId();

  return (
    <div>
      <p>ID từ URL: {id}</p>
    </div>
  );
}
