import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PageTitle } from '../../../common/components/page-title/page-title';
import { Error } from '../../../common/error/error';
import { SectionHeader } from '../../../common/components/section-header/section-header';
import { Table } from '../../../common/components/table/table';
import { Input } from '../../../common/components/input/input';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TableColumn } from '../../../common/models/table-column';
import { ApiResponse } from '../../../core/models/api-response';
import { User } from '../../auth/models/user';
import { UserService } from '../../services/user-service';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [PageTitle, Error, SectionHeader, Table, Input, FormsModule, MatIcon],
  selector: 'app-connections',
  styleUrl: './connections.css',
  templateUrl: './connections.html',
})
export class Connections implements OnInit {
    private userService = inject(UserService);
  private changeDetectorRef = inject(ChangeDetectorRef);
  private router = inject(Router);

  tableColumns: TableColumn[] = [
    { key: 'username', label: 'Username' },
    { key: 'name', label: 'Name' }
  ];

  user: any = {
    username: 'Loading...',
    email: 'Loading...',
    name: 'Loading...',
    following: []
  };

  usernameToFollow: string = '';
  errors: string[] = [];


  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.userService.getUser().subscribe({
      next: (response: ApiResponse<User>) => {
        this.user = response.data;
        console.log(this.user);
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();

        console.error('Could not load data from Express server:', err);
      }
    })
  }

  followUser(): void {
    this.userService.followUserByUsername(this.user, this.usernameToFollow).subscribe({
      next: (response: ApiResponse<User>) => {
        this.user = response.data;
        this.usernameToFollow = '';
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();
        console.error('Could not load data from Express server:', err);
      }
    });
  }

  unfollowUser(unfollowUserId: string): void {
    this.userService.unfollowUserById(this.user, unfollowUserId).subscribe({
      next: (response: ApiResponse<User>) => {
        this.user = response.data;
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        this.errors = [err.error.message]
        this.changeDetectorRef.detectChanges();
        console.error('Could not load data from Express server:', err);
      }
    });
  }
}
