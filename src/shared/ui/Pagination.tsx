import { secondaryButtonClass } from "./styles";

export const Pagination = ({
    paginator,
    onPage,
}: {
    paginator: any;
    onPage: (page: number) => void;
}) => {
    if (!paginator || paginator.last_page <= 1) return null;
    return (
        <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4 text-sm dark:border-gray-800">
            <span>
                Page {paginator.current_page} of {paginator.last_page}
            </span>
            <div className="flex gap-2">
                <button
                    className={secondaryButtonClass}
                    disabled={!paginator.prev_page_url}
                    onClick={() => onPage(paginator.current_page - 1)}
                >
                    Previous
                </button>
                <button
                    className={secondaryButtonClass}
                    disabled={!paginator.next_page_url}
                    onClick={() => onPage(paginator.current_page + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
};
