import React from "react";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/Components/ui/badge";

export default function Index({ locations }) {
    const handleDelete = (id) => {
        if (confirm("Are you sure?")) {
            Inertia.delete(`/locations/${id}`);
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Locations
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Locations</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Link href={route("locations.create")}>
                                <Button className="mb-4">Add Location</Button>
                            </Link>

                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Address</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {locations.map((loc) => (
                                        <TableRow key={loc.id}>
                                            <TableCell>{loc.id}</TableCell>
                                            <TableCell>{loc.name}</TableCell>
                                            <TableCell>{loc.address}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        loc.status === "Active"
                                                            ? "success"
                                                            : "destructive"
                                                    }
                                                >
                                                    {loc.status
                                                        .charAt(0)
                                                        .toUpperCase() +
                                                        loc.status.slice(1)}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="space-x-2">
                                                <Link
                                                    href={`/locations/${loc.id}/edit`}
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
                                                        handleDelete(loc.id)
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
