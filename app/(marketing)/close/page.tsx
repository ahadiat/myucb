import WhatsAppButton from "@/app/components/whatsapp";

export default function ClosedPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md text-center bg-white p-10 rounded-2xl shadow-sm">
        <div className="text-5xl mb-5">🔒</div>

        <h1 className="text-2xl font-bold text-red-600">
          Pendaftaran Dapo Minda Ditutup
        </h1>

        <p className="text-gray-500 mt-4">
          The meal registration period is currently closed.
          Please come back during the next registration period.
        </p>
        <WhatsAppButton />
      </div>
    </main>
  );
}
