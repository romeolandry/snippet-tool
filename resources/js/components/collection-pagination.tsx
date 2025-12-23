import type { PaginatedCollection } from "@/types";
import { Button } from "@/components/ui/button";
import { ChevronsLeftIcon, ChevronsRightIcon, Link } from "lucide-react";
import { ReactNode } from "react";


type Props = {
    collection: PaginatedCollection<unknown >;
}


function labelToIcon(s: string,index: number, count: number): ReactNode {
    if(index===0) {
        return <ChevronsLeftIcon />;
    }

    if(index===count-1) {
        return <ChevronsRightIcon />
    }

    return s;
}

export function CollectionPagination({collection}: Props) {
    return <div className="flex itmes-center justify-between">
        <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
            Page {collection.meta.current_page} of {collection.meta.last_page}
        </div>
        <nav role="navigation" aria-label="Pagination">
            <ul className="flex items-center gap-1">
                {collection.meta.links.map((link,index) => (
                    <li key={index}>
                        <Button
                            disabled={link.url===null}
                            aria-current={link.active ? 'page' : undefined}
                            data-active={link.active ? true : undefined}
                            variant={link.active ? 'outline' : 'ghost'}
                            // size="sm"
                            asChild
                        >
                            <Link href={link.url ?? '#'}>{ labelToIcon(link.label, index, collection.meta.links.length)}</Link>
                        </Button>
                    </li>
                ))}
            </ul>
        </nav>
    </div>
}
