"use client";

import { usePostApiV10Contact } from "@/api/endpoints/contact";
import { Contact } from "@/api/models/contact";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toaster";
import { useBaseConfigByKey } from "@/lib/base-config-helpers";
import {
  ChevronDown,
  Globe,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface AddressItem {
  id: number;
  name: string;
  address: string;
  phone: string;
  email?: string;
  hotline?: string;
  website?: string;
}

export default function ContactRegistrationSection() {
  const { t, ready, i18n } = useTranslation("pages/contact");
  const [mounted, setMounted] = useState(false);

  // Fetch contact addresses from baseConfig API - language-specific key
  const contactKey = i18n.language?.startsWith("en") ? "CONTACT_EN" : "CONTACT";
  const { data: baseConfigData } = useBaseConfigByKey(contactKey);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Parse addresses from API or use fallback
  const fallbackAddresses: AddressItem[] = [
    {
      id: 1,
      name: "Trụ sở chính — TP.HCM",
      address: "15 Trần Thánh Tông, Phường Tân Sơn, TP.HCM",
      phone: "0903 642 469",
      email: "keplerproperty@gmail.com",
      website: "www.kepler.com.vn",
    },
    {
      id: 2,
      name: "Văn phòng giao dịch",
      address: "756-758 Trường Chinh, Phường Tân Sơn, TP.HCM",
      phone: "0903 642 469",
      email: "keplerproperty@gmail.com",
    },
    {
      id: 3,
      name: "Văn phòng Hà Nội",
      address: "Kepler Hanoi, Quận Cầu Giấy, TP. Hà Nội",
      phone: "024 0000 000",
      email: "hanoi@keplergroup.vn",
    },
    {
      id: 4,
      name: "Văn phòng Đà Nẵng",
      address: "Kepler Da Nang, Quận Hải Châu, TP. Đà Nẵng",
      phone: "0236 0000 000",
    },
    {
      id: 5,
      name: "Văn phòng Cần Thơ",
      address: "Kepler Can Tho, Quận Ninh Kiều, TP. Cần Thơ",
      phone: "0292 0000 000",
    },
  ];

  const configValue = baseConfigData?.responseData?.rows?.[0]?.value;

  let addresses: AddressItem[] = fallbackAddresses;

  if (configValue && typeof configValue === "string") {
    try {
      const parsed = JSON.parse(configValue);
      // Check if parsed data has locations property
      if (parsed && parsed.locations && Array.isArray(parsed.locations)) {
        addresses = parsed.locations;
      } else if (Array.isArray(parsed)) {
        addresses = parsed;
      }
    } catch (error) {
      console.error("Failed to parse contact addresses:", error);
      addresses = fallbackAddresses;
    }
  }

  const { mutate: submitContact, isPending } = usePostApiV10Contact({
    mutation: {
      onSuccess: () => {
        toast.success({
          title: t("success"),
          content: t("successMessage"),
        });
        setFormData({
          name: "",
          email: "",
          phone_number: "",
          content: "",
        });
      },
      onError: (error) => {
        toast.error({
          title: t("error"),
          content: t("errorMessage"),
        });
        console.error("Contact submission error:", error);
      },
    },
  });

  const [officesOpen, setOfficesOpen] = useState(false);

  const [formData, setFormData] = useState<Omit<Contact, "id" | "created_at">>({
    name: "",
    email: "",
    phone_number: "",
    content: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    submitContact({
      data: formData,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    if (name === "phone_number") {
      const numericValue = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  if (!mounted || !ready) {
    return null;
  }

  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-xl overflow-hidden border-0 rounded-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12 bg-white">
              <div className="mb-8 border-b border-red-100 pb-6">
                <div className="flex gap-3 mb-2">
                  <div className="px-3.5 py-2.5 bg-red-100 rounded-lg flex items-center">
                    <Mail className="w-7 h-7 text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-red-600 mb-1">
                      {t("title")}
                    </h2>
                    <p className="text-sm text-gray-600">{t("subtitle")}</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-sm text-gray-700 font-medium flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-gray-600" />
                    {t("name")} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder={t("namePlaceholder")}
                    value={formData.name}
                    onChange={handleChange}
                    className="h-12 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all hover:border-gray-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-sm text-gray-700 font-medium flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-gray-600" />
                    {t("email")} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder={t("emailPlaceholder")}
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all hover:border-gray-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-sm text-gray-700 font-medium flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-gray-600" />
                    {t("phone")} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone_number"
                    type="tel"
                    required
                    placeholder={t("phonePlaceholder")}
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="h-12 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all hover:border-gray-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="content"
                    className="text-sm text-gray-700 font-medium flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-gray-600" />
                    {t("content")} <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="content"
                    name="content"
                    required
                    placeholder={t("contentPlaceholder")}
                    value={formData.content}
                    onChange={handleChange}
                    rows={4}
                    className="resize-none border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all hover:border-gray-400"
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 rounded-lg h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isPending ? t("sending") : t("submit")}
                  </Button>
                </div>
              </form>
            </div>

            {/* Address List */}
            <div className="bg-gradient-to-br from-[#DC2626] to-[#7F1D1D] p-8 lg:p-10 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-red-400/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <div className="mb-6">
                  <div className="flex gap-3">
                    <div className="px-3.5 py-2.5 bg-red-500/20 rounded-lg flex items-center">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {t("contactInfo")}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {t("branchesOffices")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
                  {/* Trụ sở chính & văn phòng giao dịch - Full width */}
                  {addresses.slice(0, 2).map((addr) => (
                    <div
                      key={addr.id}
                      className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg p-4 transition-all duration-300"
                    >
                      <h4 className="font-semibold text-white text-sm mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red-400" />
                        {addr.name}
                      </h4>
                      <div className="space-y-1.5 pl-3 text-xs">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3 h-3 text-white mt-0.5 flex-shrink-0" />
                          <p className="text-gray-200 leading-snug">
                            {addr.address}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3 text-white flex-shrink-0" />
                          <a
                            href={`tel:${addr.phone.replace(/[^\d]/g, "")}`}
                            className="text-gray-200 hover:text-white transition-colors hover:underline"
                          >
                            {addr.phone}
                          </a>
                        </div>
                        {addr.hotline && (
                          <div className="flex items-center gap-2">
                            <Headphones className="w-3 h-3 text-white flex-shrink-0" />
                            <span className="text-gray-400">{t("hotline")}: </span>
                            <a
                              href={`tel:${addr.hotline.replace(/[^\d]/g, "")}`}
                              className="text-red-200 hover:text-white transition-colors font-medium hover:underline"
                            >
                              {addr.hotline}
                            </a>
                          </div>
                        )}
                        {addr.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 text-white flex-shrink-0" />
                            <a
                              href={`mailto:${addr.email}`}
                              className="text-gray-200 hover:text-white transition-colors hover:underline"
                            >
                              {addr.email}
                            </a>
                          </div>
                        )}
                        {addr.website && (
                          <div className="flex items-center gap-2">
                            <Globe className="w-3 h-3 text-white flex-shrink-0" />
                            <a
                              href={addr.website.startsWith("http") ? addr.website : `https://${addr.website}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-gray-200 hover:text-white transition-colors hover:underline"
                            >
                              {addr.website}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Văn phòng chi nhánh - dropdown bấm mới xổ */}
                  {addresses.length > 2 && (
                    <div className="border border-white/10 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOfficesOpen(!officesOpen)}
                        className="w-full flex items-center justify-between bg-white/5 hover:bg-white/10 backdrop-blur-sm px-4 py-3 text-sm font-semibold text-white transition-colors duration-300"
                      >
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-red-400" />
                          {t("branchOffices")}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-white transition-transform duration-300 ${officesOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {officesOpen && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
                          {addresses.slice(2).map((addr) => (
                            <div
                              key={addr.id}
                              className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg p-4 transition-all duration-300"
                            >
                              <h4 className="font-semibold text-white text-sm mb-2 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-red-400" />
                                {addr.name}
                              </h4>
                              <div className="space-y-1.5 pl-3 text-xs">
                                <div className="flex items-start gap-2">
                                  <MapPin className="w-3 h-3 text-white mt-0.5 flex-shrink-0" />
                                  <p className="text-gray-200 leading-snug">
                                    {addr.address}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="w-3 h-3 text-white flex-shrink-0" />
                                  <a
                                    href={`tel:${addr.phone.replace(/[^\d]/g, "")}`}
                                    className="text-gray-200 hover:text-white transition-colors hover:underline"
                                  >
                                    {addr.phone}
                                  </a>
                                </div>
                                {addr.hotline && (
                                  <div className="flex items-center gap-2">
                                    <Headphones className="w-3 h-3 text-white flex-shrink-0" />
                                    <span className="text-gray-400">{t("hotline")}: </span>
                                    <a
                                      href={`tel:${addr.hotline.replace(/[^\d]/g, "")}`}
                                      className="text-red-200 hover:text-white transition-colors font-medium hover:underline"
                                    >
                                      {addr.hotline}
                                    </a>
                                  </div>
                                )}
                                {addr.email && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="w-3 h-3 text-white flex-shrink-0" />
                                    <a
                                      href={`mailto:${addr.email}`}
                                      className="text-gray-200 hover:text-white transition-colors hover:underline"
                                    >
                                      {addr.email}
                                    </a>
                                  </div>
                                )}
                                {addr.website && (
                                  <div className="flex items-center gap-2">
                                    <Globe className="w-3 h-3 text-white flex-shrink-0" />
                                    <a
                                      href={addr.website.startsWith("http") ? addr.website : `https://${addr.website}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-gray-200 hover:text-white transition-colors hover:underline"
                                    >
                                      {addr.website}
                                    </a>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
