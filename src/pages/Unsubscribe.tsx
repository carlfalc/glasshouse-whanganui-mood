import Layout from "@/components/site/Layout";

// Unsubscribing is handled by the link in the footer of every email.
const Unsubscribe = () => (
  <Layout title="Unsubscribe — Glass House" description="Manage your email preferences.">
    <section className="pt-40 pb-32 text-center container-narrow min-h-[60vh]">
      <p className="text-[11px] uppercase tracked text-brass mb-6">Email preferences</p>
      <h1 className="font-serif text-4xl text-cream mb-6">Unsubscribe</h1>
      <p className="text-cream/70 max-w-md mx-auto">
        To stop receiving emails from us, use the unsubscribe link at the bottom of any email we've sent you.
      </p>
    </section>
  </Layout>
);

export default Unsubscribe;
