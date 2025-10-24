import React from "react";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function Index({ therapists }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure?")) {
            Inertia.delete(`/therapists/${id}`);
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Therapists
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Therapists</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                                <Link href="/therapists/create">
                                    <Button>Add Therapist</Button>
                                </Link>
                            </div>

                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {therapists.map((t) => (
                                        <TableRow key={t.id}>
                                            <TableCell>{t.id}</TableCell>
                                            <TableCell>{t.name}</TableCell>
                                            <TableCell>{t.email}</TableCell>
                                            <TableCell>
                                                {t.location?.name}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        t.status === "Active"
                                                            ? "success"
                                                            : "destructive"
                                                    }
                                                >
                                                    {t.status
                                                        .charAt(0)
                                                        .toUpperCase() +
                                                        t.status.slice(1)}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="space-x-2">
                                                <Link
                                                    href={`/therapists/${t.id}/edit`}
                                                >
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                    >
                                                        Edit
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDelete(t.id)
                                                    }
                                                >
                                                    Delete
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
