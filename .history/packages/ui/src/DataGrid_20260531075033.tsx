import React from 'react'

interface Column {
    key: string;
    title: string;
    render?: (item: any, index: number) => React.ReactNode;
    className?: string;
    headerClassName?: string;
    cellClassName?: string;
}

interface DataGridProps {
    columns?: Column[];
    data?: any[];
    loading?: boolean;
    loadingMessage?: string;
    emptyMessage?: string;
    emptyDescription?: string;
    emptyIcon?: React.ReactNode;
    showPagination?: boolean;
    currentPage?: number;
    totalPages?: number;
    itemsPerPage?: number;
    totalItems?: number;
    onPageChange?: (page: number) => void;
    onClearFilters?: (() => void) | null;
    className?: string;
    tableClassName?: string;
    theadClassName?: string;
    tbodyClassName?: string;
    rowClassName?: string;
    cellClassName?: string;
    headerCellClassName?: string;
}

const DataGrid: React.FC<DataGridProps> = ({
    columns = [],
    data = [],
    loading = false,
    loadingMessage = 'Loading data...',
    emptyMessage = 'No data found',
    emptyDescription = 'Get started by adding your first item',
    emptyIcon = (
        <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
    ),
    showPagination = true,
    currentPage = 1,
    totalPages = 1,
    itemsPerPage = 10,
    totalItems = 0,
    onPageChange = () => {},
    onClearFilters = null,
    className = '',
    tableClassName = 'min-w-full divide-y divide-gray-200',
    theadClassName = 'bg-gray-50',
    tbodyClassName = 'bg-white divide-y divide-gray-200',
    rowClassName = 'hover:bg-gray-50 transition-colors',
    cellClassName = 'px-6 py-4 whitespace-nowrap',
    headerCellClassName = 'px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider font-semibold'
}) => {
    // Handle both 0-based and 1-based pagination
    const isZeroBased = currentPage === 0 || (currentPage > 0 && currentPage < totalPages);
    const startIndex = isZeroBased ? currentPage * itemsPerPage : (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

    const renderCell = (column: Column, item: any, index: number) => {
        if (column.render) {
            return column.render(item, index)
        }

        const value = item[column.key]
        return <span className={column.className || ''}>{value || 'N/A'}</span>
    }

    const renderPagination = () => {
        if (!showPagination || totalPages <= 1 || totalItems === 0) return null

        return (
            <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-6 py-4 border-t border-gray-200 bg-gray-50 gap-4">
                <div className="flex items-center text-sm text-gray-700">
                    <span>
                        Showing <span className="font-semibold">{startIndex + 1}</span> to <span className="font-semibold">{endIndex}</span> of <span className="font-semibold">{totalItems}</span> items
                    </span>
                </div>
                <div className="flex items-center space-x-2 flex-wrap justify-center md:justify-end">
                    <button
                        onClick={() => onPageChange(isZeroBased ? Math.max(0, currentPage - 1) : Math.max(1, currentPage - 1))}
                        disabled={currentPage === (isZeroBased ? 0 : 1)}
                        className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors text-gray-700 whitespace-nowrap"
                        aria-label="Previous page"
                    >
                        ← Previous
                    </button>

                    {/* Page Numbers */}
                    <div className="flex space-x-1">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            const pageNum = Math.max(isZeroBased ? 0 : 1, Math.min((isZeroBased ? totalPages - 1 : totalPages) - 4, (isZeroBased ? currentPage : currentPage - 1) - 2)) + i
                            if (isZeroBased && pageNum >= totalPages) return null
                            if (!isZeroBased && pageNum > totalPages) return null
                            return (
                                <button
                                    key={pageNum}
                                    onClick={() => onPageChange(pageNum)}
                                    className={`px-3 md:px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                                        currentPage === pageNum
                                            ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                                            : 'border-gray-300 hover:bg-white text-gray-700'
                                    }`}
                                    aria-label={`Page ${isZeroBased ? pageNum + 1 : pageNum}`}
                                    aria-current={currentPage === pageNum ? 'page' : undefined}
                                >
                                    {isZeroBased ? pageNum + 1 : pageNum}
                                </button>
                            )
                        })}
                    </div>

                    <button
                        onClick={() => onPageChange(isZeroBased ? Math.min(totalPages - 1, currentPage + 1) : Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === (isZeroBased ? totalPages - 1 : totalPages)}
                        className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors text-gray-700 whitespace-nowrap"
                        aria-label="Next page"
                    >
                        Next →
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className={className}>
            {loading ? (
                <div className="flex justify-center items-center py-16">
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                        <span className="mt-4 text-gray-600 font-medium">{loadingMessage}</span>
                    </div>
                </div>
            ) : (
                <>
                    <div className="overflow-x-auto rounded-t-lg border border-b-0 border-gray-200">
                        <table className={tableClassName}>
                            <thead className={theadClassName}>
                                <tr>
                                    {columns.map((column, index) => (
                                        <th
                                            key={column.key || index}
                                            className={column.headerClassName || headerCellClassName}
                                        >
                                            {column.title}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className={tbodyClassName}>
                                {data.length === 0 ? (
                                    <tr>
                                        <td colSpan={columns.length} className="px-6 py-16">
                                            <div className="flex flex-col items-center justify-center">
                                                {emptyIcon}
                                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{emptyMessage}</h3>
                                                <p className="text-gray-500 mb-4 text-center max-w-sm">{emptyDescription}</p>
                                                {onClearFilters && (
                                                    <button
                                                        onClick={onClearFilters}
                                                        className="px-4 py-2 text-primary-600 hover:text-primary-700 text-sm font-medium border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
                                                    >
                                                        Clear filters
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((item, index) => (
                                        <tr key={item.id || item._id || index} className={rowClassName}>
                                            {columns.map((column, colIndex) => (
                                                <td
                                                    key={column.key || colIndex}
                                                    className={column.cellClassName || cellClassName}
                                                >
                                                    {renderCell(column, item, index)}
                                                </td>
                                            ))}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {renderPagination()}
                </>
            )}
        </div>
    )
}

export default DataGrid
