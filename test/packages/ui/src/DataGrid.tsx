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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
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
    cellClassName = 'px-3 py-3 whitespace-nowrap',
    headerCellClassName = 'px-3 py-3 text-left text-xs text-gray-500 uppercase tracking-wider font-semibold text-gray-900'
}) => {
    // Handle both 0-based and 1-based pagination
    const isZeroBased = currentPage === 0 || (currentPage > 0 && currentPage < totalPages);
    const displayPage = isZeroBased ? currentPage + 1 : currentPage;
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
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-gray-700">
                    <span>
                        Showing {startIndex + 1} to {endIndex} of {totalItems} items
                    </span>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => onPageChange(isZeroBased ? Math.max(0, currentPage - 1) : Math.max(1, currentPage - 1))}
                        disabled={currentPage === (isZeroBased ? 0 : 1)}
                        className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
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
                                    className={`px-3 py-1 border rounded text-sm transition-colors ${
                                        currentPage === pageNum
                                            ? 'bg-blue-600 text-white border-blue-600'
                                            : 'border-gray-300 hover:bg-gray-50'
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
                        className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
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
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600">{loadingMessage}</span>
                </div>
            ) : (
                <>
                    <div className="overflow-x-auto">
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
                                        <td colSpan={columns.length} className={`${cellClassName} ${columns[0].cellClassName || ''}`}>
                                            <div className="flex flex-col items-center">
                                                {emptyIcon}
                                                <h3 className="text-lg font-medium text-gray-900 mb-2">{emptyMessage}</h3>
                                                <p className="text-gray-500 mb-4">{emptyDescription}</p>
                                                {onClearFilters && (
                                                    <button
                                                        onClick={onClearFilters}
                                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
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
