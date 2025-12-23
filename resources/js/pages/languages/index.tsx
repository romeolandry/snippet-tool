import {withAppLayout} from '@/layouts/app-layout';
import languages from '@/routes/languages';
import { Language, PaginatedCollection, type BreadcrumbItem } from '@/types';
import { Table, TableBody , TableHead, TableHeader, TableRow, TableCell} from '@/components/ui/table';
import { CollectionPagination } from '@/components/collection-pagination';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Languages',
        href: languages.index().url,
    },
];

type Props = {
    collection: PaginatedCollection<Language>;
}

function addPagination(collection: PaginatedCollection<Language>) {
    if(collection.data.length > collection.meta.per_page){
        return <CollectionPagination collection={collection} />;
    }
    return null;
}

export default withAppLayout(breadcrumbs, ({collection}: Props) =>{

    return <div>
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {
                    collection.data.map(item => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.id}</TableCell>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.code}</TableCell>
                        </TableRow>
                    ))
                }
            </TableBody>
        </Table>
        {addPagination(collection)}
    </div>
});
