import VideoForm from "@/components/admin/VideoForm";

export const metadata = { title: "فيديو جديد — لوحة التحكم" };

export default function NewVideoPage() {
  return (
    <div>
      <h1 className="mb-6 font-serif-heading text-3xl">فيديو جديد</h1>
      <VideoForm />
    </div>
  );
}
