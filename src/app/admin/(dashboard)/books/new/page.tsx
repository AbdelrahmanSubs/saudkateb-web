import BookForm from "@/components/admin/BookForm";

export const metadata = { title: "كتاب جديد — لوحة التحكم" };

export default function NewBookPage() {
  return (
    <div>
      <h1 className="mb-6 font-serif-heading text-3xl">كتاب جديد</h1>
      <BookForm />
    </div>
  );
}
