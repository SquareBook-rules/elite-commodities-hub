import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
}

interface EventRegistration {
  id: string;
  email: string;
  created_at: string;
}

const Admin = () => {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"inquiries" | "registrations">("inquiries");
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/admin-login");
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin");

      if (!roles || roles.length === 0) {
        await supabase.auth.signOut();
        navigate("/admin-login");
        return;
      }
      fetchData();
    };
    checkAuth();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    const [inq, reg] = await Promise.all([
      supabase.from("contact_inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("event_registrations").select("*").order("created_at", { ascending: false }),
    ]);
    setInquiries((inq.data as ContactInquiry[]) || []);
    setRegistrations((reg.data as EventRegistration[]) || []);
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin-login");
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    });

  const tabClasses = (active: boolean) =>
    `px-6 py-2 text-xs tracking-[0.15em] uppercase font-medium transition-colors ${
      active ? "text-foreground border-b border-foreground" : "text-muted-foreground hover:text-foreground"
    }`;

  if (loading) {
    return (
      <div className="bg-background text-foreground min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Loading…</p>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
          <h1 className="font-serif text-xl font-medium">Admin Dashboard</h1>
          <button onClick={handleSignOut} className="text-muted-foreground text-xs tracking-[0.15em] uppercase hover:text-foreground transition-colors">
            Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-px bg-border mb-10">
          <div className="bg-background p-6">
            <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-2">Contact Inquiries</p>
            <p className="font-serif text-3xl font-medium">{inquiries.length}</p>
          </div>
          <div className="bg-background p-6">
            <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-2">Event Registrations</p>
            <p className="font-serif text-3xl font-medium">{registrations.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-border mb-8">
          <button onClick={() => setTab("inquiries")} className={tabClasses(tab === "inquiries")}>
            Inquiries ({inquiries.length})
          </button>
          <button onClick={() => setTab("registrations")} className={tabClasses(tab === "registrations")}>
            Registrations ({registrations.length})
          </button>
        </div>

        {/* Content */}
        {tab === "inquiries" && (
          <div className="space-y-0 border-t border-border">
            {inquiries.length === 0 && (
              <p className="text-muted-foreground text-sm py-8">No inquiries yet.</p>
            )}
            {inquiries.map((inq) => (
              <div key={inq.id} className="border-b border-border py-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <p className="font-medium text-sm">{inq.name}</p>
                    <p className="text-muted-foreground text-xs">{inq.email}{inq.phone ? ` · ${inq.phone}` : ""}</p>
                  </div>
                  <p className="text-muted-foreground text-xs shrink-0">{formatDate(inq.created_at)}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{inq.message}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "registrations" && (
          <div className="space-y-0 border-t border-border">
            {registrations.length === 0 && (
              <p className="text-muted-foreground text-sm py-8">No registrations yet.</p>
            )}
            {registrations.map((reg) => (
              <div key={reg.id} className="border-b border-border py-4 flex items-center justify-between">
                <p className="text-sm">{reg.email}</p>
                <p className="text-muted-foreground text-xs">{formatDate(reg.created_at)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
