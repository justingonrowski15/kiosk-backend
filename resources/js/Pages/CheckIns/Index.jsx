import React from "react";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Index({ checkIns }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure?")) {
            Inertia.delete(`/check-ins/${id}`);
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    CheckIns
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>CheckIns</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {/* <div className="mb-4">
                                <Link href="/check-ins/create">
                                    <Button>Add CheckIn</Button>
                                </Link>
                            </div> */}

                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Therapist</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {checkIns.map((c) => (
                                        <TableRow key={c.id}>
                                            <TableCell>{c.id}</TableCell>
                                            <TableCell>
                                                {c.therapist?.name}
                                            </TableCell>
                                            <TableCell>
                                                {c.location?.name}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        c.status ===
                                                        "Checked In"
                                                            ? "success"
                                                            : "destructive"
                                                    }
                                                >
                                                    {c.status
                                                        .charAt(0)
                                                        .toUpperCase() +
                                                        c.status.slice(1)}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="space-x-2">
                                                <Link
                                                    href={`/check-ins/${c.id}/edit`}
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
                                                        handleDelete(c.id)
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
