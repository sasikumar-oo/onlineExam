import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ConfirmationService, MessageService } from "primeng/api";
import { AvatarModule } from "primeng/avatar";
import { AvatarGroupModule } from "primeng/avatargroup";
import { ButtonModule } from "primeng/button";
import { ConfirmDialog } from "primeng/confirmdialog";
import { Dialog } from "primeng/dialog";
import { DropdownModule } from "primeng/dropdown";
import { IconFieldModule } from "primeng/iconfield";
import { InputIconModule } from "primeng/inputicon";
import { InputNumber } from "primeng/inputnumber";
import { InputTextModule } from "primeng/inputtext";
import { RadioButton } from "primeng/radiobutton";
import { RatingModule } from "primeng/rating";
import { SelectModule } from "primeng/select";
import { Table, TableModule } from "primeng/table";
import { TextareaModule } from "primeng/textarea";
import { ToastModule } from "primeng/toast";
import { ToolbarModule } from "primeng/toolbar";
import { Product, ProductService } from "../../pages/service/product.service";
import { ApiService } from './../../pages/service/api.service';

@Component({
    standalone: true,
    imports: [TableModule, RatingModule,
        Dialog, ButtonModule, SelectModule, ToastModule, ToolbarModule, ConfirmDialog, InputTextModule, TextareaModule, CommonModule, DropdownModule, RadioButton, InputTextModule, FormsModule, InputNumber, IconFieldModule, InputIconModule],
    providers: [MessageService, ConfirmationService, ProductService, ApiService, AvatarModule, AvatarGroupModule],
    selector: 'app-search-page',
    templateUrl: 'searchPage.html',
    styleUrl: 'searchPage.scss',
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class SearchPage implements OnInit {
    productDialog: boolean = false;

    DataList!: Product[];

    product!: Product;

    selectedProducts!: Product[] | null;

    submitted: boolean = false;

    statuses!: any[];

    @ViewChild('dt') dt!: Table;
    @Input() PageTitle: string = 'Search Page';

    cols: any[] = [];

    @Output() PageMode: EventEmitter<any> = new EventEmitter();
    @Output() PageRecord: EventEmitter<any> = new EventEmitter();
    @Input() ApiUrl: string = "";

    exportColumns!: any[];

    constructor(
        private productService: ProductService,
        public apiService: ApiService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private cd: ChangeDetectorRef
    ) { }
    ngOnInit(): void {
        this.loadDemoData();
    }

    exportCSV() {
        this.dt.exportCSV();
    }

    loadDemoData() {
        this.apiService.CommonGetService(this.apiService.AdminApi, this.ApiUrl, {}).subscribe((result: any) => {
            if (result.response._code == "111") {
                this.DataList = result.detail;
            }
            else if (result.response._code == "333") {
                this.messageService.add({ severity: 'info', summary: 'Info', detail: result.response._Description, life: 1000 })
            }
            else {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: result.response._Description, life: 1000 })
            }
            this.cols = result.columns;
        })
    }

    openNew() {
        this.product = {};
        this.submitted = false;
        this.productDialog = true;
    }

    editProduct(product: Product) {
        this.product = { ...product };
        this.productDialog = true;
    }

    deleteSelectedProducts() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete the selected products?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.DataList = this.DataList.filter((val) => !this.selectedProducts?.includes(val));
                this.selectedProducts = null;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Products Deleted',
                    life: 3000
                });
            }
        });
    }

    hideDialog() {
        this.productDialog = false;
        this.submitted = false;
    }

    deleteProduct(product: Product) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + product.name + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.DataList = this.DataList.filter((val) => val.id !== product.id);
                this.product = {};
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Product Deleted',
                    life: 3000
                });
            }
        });
    }

    findIndexById(id: string): number {
        let index = -1;
        for (let i = 0; i < this.DataList.length; i++) {
            if (this.DataList[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    createId(): string {
        let id = '';
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (var i = 0; i < 5; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    getSeverity(status: string) {
        switch (status) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warning';
            case 'OUTOFSTOCK':
                return 'danger';
            default:
                return 'secondary';
        }
    }

    saveProduct() {
        this.submitted = true;

        if (this.product.name?.trim()) {
            if (this.product.id) {
                this.DataList[this.findIndexById(this.product.id)] = this.product;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Product Updated',
                    life: 3000
                });
            } else {
                this.product.id = this.createId();
                this.product.image = 'product-placeholder.svg';
                this.DataList.push(this.product);
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Product Created',
                    life: 3000
                });
            }

            this.DataList = [...this.DataList];
            this.productDialog = false;
            this.product = {};
        }
    }

    Create(value: number) {
        this.PageMode.emit(value)
    }

    PageEdit(event: any, mode: number) {
        this.PageRecord.emit(event)
        this.PageMode.emit(mode);
    }
}
