import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Download } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import { storage } from '@/lib/storage';

type Earner = {
  id: string;
  name: string;
  badgeName: string;
  lastChanged: string;
  status: 'Pending' | 'Accepted' | 'Shared';
};

export const DataTable = () => {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const earners = storage.getEarners();

  const filteredData = useMemo(() => {
    let filtered = earners;

    // Search filter
    if (search) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.badgeName.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => item.status === statusFilter);
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.lastChanged).getTime() - new Date(a.lastChanged).getTime());

    return filtered;
  }, [earners, search, statusFilter]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const getStatusBadge = (status: string) => {
    const variants = {
      Pending: 'secondary',
      Accepted: 'default',
      Shared: 'outline'
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status === 'Pending' ? t.earners.status.pending : 
         status === 'Accepted' ? t.earners.status.accepted : 
         status === 'Shared' ? t.earners.status.shared : status}
      </Badge>
    );
  };

  const handleExport = () => {
    // Stub for CSV export
    console.log('Exporting CSV...', filteredData);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <CardTitle className="text-2xl font-bold text-primary">
            {t.earners.title}
          </CardTitle>
          <Button onClick={handleExport} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            {t.earners.export}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t.earners.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.earners.allStatus}</SelectItem>
              <SelectItem value="Pending">{t.earners.status.pending}</SelectItem>
              <SelectItem value="Accepted">{t.earners.status.accepted}</SelectItem>
              <SelectItem value="Shared">{t.earners.status.shared}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.earners.columns.earner}</TableHead>
                <TableHead>{t.earners.columns.badge}</TableHead>
                <TableHead>{t.earners.columns.lastChanged}</TableHead>
                <TableHead>{t.earners.columns.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="max-w-md">
                    <div className="truncate" title={item.badgeName}>
                      {item.badgeName}
                    </div>
                  </TableCell>
                  <TableCell>{item.lastChanged}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{t.earners.rowsPerPage}</span>
            <Select value={pageSize.toString()} onValueChange={(value) => {
              setPageSize(Number(value));
              setCurrentPage(1);
            }}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">
              {t.earners.showing
                .replace('{start}', ((currentPage - 1) * pageSize + 1).toString())
                .replace('{end}', Math.min(currentPage * pageSize, filteredData.length).toString())
                .replace('{total}', filteredData.length.toString())
              }
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              {t.earners.previous}
            </Button>
            <span className="text-sm text-muted-foreground">
              {t.earners.pageOf
                .replace('{current}', currentPage.toString())
                .replace('{total}', totalPages.toString())
              }
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              {t.earners.next}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};