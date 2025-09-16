import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { useI18n } from '@/context/I18nContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Trash2, ChevronDown, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BadgeTemplate {
  id: string;
  name: string;
  state: 'Published' | 'Draft';
  upload: string;
  issued: number;
  icon: string;
}

const badgeTemplates: BadgeTemplate[] = [
  {
    id: '1',
    name: 'ISO 17025 – Especialista en Validación de Métodos Analíticos',
    state: 'Published',
    upload: 'Sep 9, 2025',
    issued: 0,
    icon: '/lovable-uploads/462bfd6d-98fb-4d4b-b53b-9ef9856cea4e.png'
  },
  {
    id: '2',
    name: 'Auditor Líder Internacional ISO – 17025',
    state: 'Published',
    upload: 'Sep 9, 2025',
    issued: 0,
    icon: '/lovable-uploads/462bfd6d-98fb-4d4b-b53b-9ef9856cea4e.png'
  },
  {
    id: '3',
    name: 'ISO 22000 – Experto en implementación de HACCP y PRP',
    state: 'Published',
    upload: 'Sep 9, 2025',
    issued: 0,
    icon: '/lovable-uploads/462bfd6d-98fb-4d4b-b53b-9ef9856cea4e.png'
  }
];

export default function Badges() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredBadges = badgeTemplates.filter(badge => {
    const matchesSearch = badge.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || badge.state.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{t.navbar.badges}</h1>
            <p className="text-muted-foreground">
              {t.badges.description}
            </p>
          </div>
          <Button 
            onClick={() => navigate('/badges/create-template')}
            className="flex items-center gap-2 self-start"
          >
            <Plus className="h-4 w-4" />
            {t.badges.createButton}
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t.badges.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t.badges.allStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.badges.allStatus}</SelectItem>
              <SelectItem value="published">{t.badges.published}</SelectItem>
              <SelectItem value="draft">{t.badges.draft}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold">{t.badges.columns.name}</TableHead>
                <TableHead className="font-semibold">{t.badges.columns.state}</TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-1">
                    {t.badges.columns.upload}
                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold">{t.badges.columns.issued}</TableHead>
                <TableHead className="font-semibold">{t.badges.columns.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBadges.map((badge) => (
                <TableRow key={badge.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                        <img 
                          src={badge.icon} 
                          alt="Badge icon" 
                          className="w-8 h-8 object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.parentElement!.innerHTML = '<div class="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs font-bold">B</div>';
                          }}
                        />
                      </div>
                      <span className="font-medium text-sm">{badge.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={badge.state === 'Published' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {badge.state === 'Published' ? t.badges.published : t.badges.draft}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {badge.upload}
                  </TableCell>
                  <TableCell className="text-sm">
                    {badge.issued}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredBadges.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            {t.badges.noResults}
          </div>
        )}
      </div>
    </Layout>
  );
}