'use client';

import { useFirestore, useUser } from '@/firebase';
import { getProductsCollection, deleteProduct } from '@/lib/data/products';
import { useCollection } from 'react-firebase-hooks/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AddProductSheet } from '../components/add-product-sheet';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo } from 'react';
import { MoreHorizontal, Pencil, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { type ProductWithId } from '@/lib/types';
import { EditProductSheet } from '../components/edit-product-sheet';
import { DeleteProductDialog } from '../components/delete-product-dialog';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

export default function AdminProductsPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const productsCollection = firestore
    ? getProductsCollection(firestore)
    : null;
  const [productsSnapshot, loading, error] = useCollection(productsCollection);

  const [editingProduct, setEditingProduct] = useState<ProductWithId | null>(
    null
  );
  const [deletingProduct, setDeletingProduct] = useState<ProductWithId | null>(
    null
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const handleDelete = () => {
    if (!firestore || !deletingProduct) return;
    deleteProduct(firestore, deletingProduct.id);
    toast({
      title: 'Product Deleted',
      description: `"${deletingProduct.name}" has been successfully removed.`,
    });
    setDeletingProduct(null);
  };

  const products: ProductWithId[] =
    useMemo(() => productsSnapshot?.docs.map((doc) => doc.data() as ProductWithId) ?? [], [productsSnapshot]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower) ||
        product.productType.toLowerCase().includes(searchLower);

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'inStock' && product.inStock) ||
        (statusFilter === 'outOfStock' && !product.inStock);

      return matchesSearch && matchesStatus;
    });
  }, [products, searchTerm, statusFilter]);

  if (!user) {
    return null;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Products</CardTitle>
            <AddProductSheet />
          </div>
          <CardDescription>
            Manage your product catalog. View, search, and edit product details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between pb-4 gap-2">
            <Tabs defaultValue="all" onValueChange={setStatusFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="inStock">In Stock</TabsTrigger>
                <TabsTrigger value="outOfStock">Out of Stock</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, category, or type..."
                className="w-full rounded-lg bg-background pl-8 md:w-[250px] lg:w-[350px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Category</TableHead>
                  <TableHead className="hidden md:table-cell">Type</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      Loading products...
                    </TableCell>
                  </TableRow>
                )}
                {error && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-destructive text-center py-8"
                    >
                      Error: {error.message}
                    </TableCell>
                  </TableRow>
                )}
                {filteredProducts.length === 0 && !loading && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground py-16"
                    >
                      <Search className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-4">No products found matching your criteria.</p>
                      {products.length === 0 && (
                          <p className="text-sm mt-2">Add your first product to get started.</p>
                      )}
                    </TableCell>
                  </TableRow>
                )}
                {filteredProducts.map((product) => {
                  return (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">
                        {product.name}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{product.category}</TableCell>
                      <TableCell className="hidden md:table-cell">{product.productType}</TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={product.inStock ? 'secondary' : 'destructive'}
                        >
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => setEditingProduct(product)}
                            >
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => setDeletingProduct(product)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        <CardFooter>
            <div className="text-xs text-muted-foreground">
                Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products.
            </div>
        </CardFooter>
      </Card>

      {editingProduct && (
        <EditProductSheet
          product={editingProduct}
          open={!!editingProduct}
          onOpenChange={(isOpen) => !isOpen && setEditingProduct(null)}
        />
      )}
      {deletingProduct && (
        <DeleteProductDialog
          productName={deletingProduct.name}
          open={!!deletingProduct}
          onOpenChange={(isOpen) => !isOpen && setDeletingProduct(null)}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
}
