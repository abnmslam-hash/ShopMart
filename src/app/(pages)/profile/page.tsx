"use client";
import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader, User, MapPin, Edit2, Save, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface Address {
  _id?: string;
  name: string;
  details: string;
  city: string;
  phone: string;
}

export default function Profile() {
  const { user, token } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [address, setAddress] = useState<Address>({
    name: "",
    details: "",
    city: "",
    phone: "",
  });

  useEffect(() => {
    if (user && token) {
      fetchAddresses();
      setIsLoading(false);
    }
  }, [user, token]);

  const fetchAddresses = async () => {
    if (!token) return;
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/addresses",
        {
          headers: { token },
        },
      );
      const data = await response.json();
      if (data.status === "success") {
        setAddresses(data.data || []);
        if (data.data?.length > 0) {
          setAddress(data.data[0]);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveAddress = async () => {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const url = address._id
        ? `https://ecommerce.routemisr.com/api/v1/addresses/${address._id}`
        : "https://ecommerce.routemisr.com/api/v1/addresses";

      const method = address._id ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: address.name || user?.name || "",
          details: address.details,
          phone: address.phone,
          city: address.city,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        toast.success(
          address._id
            ? "Address updated successfully!"
            : "Address added successfully!",
        );
        setIsEditing(false);
        fetchAddresses();
      } else {
        toast.error(data.message || "Failed to save address");
      }
    } catch (error) {
      toast.error("Failed to save address");
    }
  };

  const handleDeleteAddress = async (addressId?: string) => {
    if (!token || !addressId) return;
    if (!confirm("Are you sure you want to delete this address?")) return;

    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/addresses/${addressId}`,
        {
          method: "DELETE",
          headers: { token },
        },
      );

      const data = await response.json();

      if (data.status === "success") {
        toast.success("Address deleted successfully!");
        fetchAddresses();
      } else {
        toast.error(data.message || "Failed to delete address");
      }
    } catch (error) {
      toast.error("Failed to delete address");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin" size={40} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <User className="mx-auto mb-4" size={48} />
          <p className="mb-4">Please login to view profile</p>
          <Button asChild>
            <a href="/login">Login</a>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto max-w-4xl px-4 grid lg:grid-cols-2 gap-8">
        {/* Personal Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex gap-2 items-center">
              <User size={20} /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone || "Not provided"}
            </p>
          </CardContent>
        </Card>

        {/* Addresses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span className="flex gap-2 items-center">
                <MapPin size={20} /> Address Management
              </span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setAddress({
                    name: user.name,
                    details: "",
                    city: "",
                    phone: "",
                  });
                  setIsEditing(true);
                }}
              >
                <Plus size={16} /> Add New
              </Button>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {isEditing ? (
              /* ===== FORM ===== */
              <div className="space-y-3">
                <Label>Street Address</Label>
                <Textarea
                  value={address.details}
                  onChange={(e) =>
                    setAddress({ ...address, details: e.target.value })
                  }
                />

                <Label>City</Label>
                <Input
                  value={address.city}
                  onChange={(e) =>
                    setAddress({ ...address, city: e.target.value })
                  }
                />

                <Label>Phone</Label>
                <Input
                  value={address.phone}
                  onChange={(e) =>
                    setAddress({ ...address, phone: e.target.value })
                  }
                />

                <div className="flex gap-2">
                  <Button onClick={handleSaveAddress}>
                    <Save size={16} /> Save
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : addresses.length > 0 ? (
              /* ===== LIST ===== */
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <div
                    key={addr._id}
                    className="border rounded p-3 flex justify-between"
                  >
                    <div>
                      <p className="font-semibold">{addr.name}</p>
                      <p>{addr.details}</p>
                      <p>{addr.city}</p>
                      <p>{addr.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setAddress(addr);
                          setIsEditing(true);
                        }}
                      >
                        <Edit2 size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteAddress(addr._id)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* ===== EMPTY ===== */
              <div className="text-center py-8">
                <MapPin className="mx-auto mb-4" size={40} />
                <p>No saved addresses</p>
                <Button className="mt-4" onClick={() => setIsEditing(true)}>
                  <Plus size={16} /> Add Address
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
