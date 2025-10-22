import {
    Table,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"


export function TaskTable() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
        </Table>
    )
}
