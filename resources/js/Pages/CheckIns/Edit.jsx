import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

export default function Edit({ checkIn, therapists, locations }) {
    const [data, setData] = useState({
        therapist_id: checkIn.therapist_id,
        location_id: checkIn.location_id,
        status: checkIn.status,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        Inertia.put(`/check-ins/${checkIn.id}`, data);
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Edit Check-In
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Check-In</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block mb-1">
                                        Therapist
                                    </label>
                                    <Select
                                        value={data.therapist_id}
                                        onValueChange={(value) =>
                                            setData({
                                                ...data,
                                                therapist_id: value,
                                            })
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select therapist" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {therapists.map((t) => (
                                                <SelectItem
                                                    key={t.id}
                                                    value={t.id}
                                                >
                                                    {t.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block mb-1">
                                        Location
                                    </label>
                                    <Select
                                        value={data.location_id}
                                        onValueChange={(value) =>
                                            setData({
                                                ...data,
                                                location_id: value,
                                            })
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select location" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {locations.map((l) => (
                                                <SelectItem
                                                    key={l.id}
                                                    value={l.id}
                                                >
                                                    {l.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block mb-1">Status</label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) =>
                                            setData({ ...data, status: value })
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Checked In">
                                                Checked In
                                            </SelectItem>
                                            <SelectItem value="Checked Out">
                                                Checked Out
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex space-x-2">
                                    <Button type="submit">
                                        Update Check-In
                                    </Button>
                                    <Link href="/check-ins">
                                        <Button variant="outline">
                                            Cancel
                                        </Button>
                                    </Link>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
