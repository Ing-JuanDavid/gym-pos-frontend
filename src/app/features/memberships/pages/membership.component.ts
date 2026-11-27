import {
    Component,
    OnInit,
    computed,
    inject,
    signal
} from '@angular/core';

import { MembershipService } from '../services/membership.service';
import { MembershipDetail } from '../models/membership.model';
import { LucideIdCard } from '@lucide/angular';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-membership-list',
    standalone: true,
    templateUrl: './membership-list.component.html',
    imports: [
        LucideIdCard,
        DatePipe,
        RouterLink
    ]
})
export class MembershipListComponent
    implements OnInit {

    private readonly membershipService =
        inject(MembershipService);

    memberships =
        signal<MembershipDetail[]>([]);

    selectedFilter =
        signal<boolean | undefined>(
            undefined
        );

    searchTerm =
        signal('');

    loading =
        signal(true);

    filteredMemberships = computed(() => {

        const search =
            this.searchTerm()
                .trim()
                .toLowerCase();

        if (!search) {
            return this.memberships();
        }

        return this.memberships()
            .filter(membership => {

                const customerName =
                    membership.customerName
                        .toLowerCase();

                const nuip =
                    membership.nuip
                        .toString();

                return (
                    customerName.includes(search) ||
                    nuip.includes(search)
                );

            });

    });

    activeMemberships =
        computed(() =>
            this.memberships()
                .filter(
                    membership =>
                        membership.status
                )
                .length
        );

    ngOnInit(): void {
        this.loadMemberships();
    }

    loadMemberships(): void {

        this.loading.set(true);

        this.membershipService
            .getAll(
                this.selectedFilter()
            )
            .subscribe({

                next: memberships => {

                    this.memberships.set(
                        memberships
                    );

                    this.loading.set(false);

                },

                error: error => {

                    console.error(error);

                    this.loading.set(false);

                }

            });

    }

    toggleStatus(
        membership: MembershipDetail
    ): void {

        const newStatus =
            !membership.status;

        this.membershipService
            .update(
                membership.membershipId,
                newStatus
            )
            .subscribe({

                next: () => {

                    this.memberships.update(
                        memberships =>
                            memberships.map(m => {

                                if (
                                    m.membershipId !==
                                    membership.membershipId
                                ) {
                                    return m;
                                }

                                return {
                                    ...m,
                                    status: newStatus
                                };

                            })
                    );

                },

                error: error => {

                    console.error(error);

                }

            });

    }

    filterMemberships(
        active?: boolean
    ): void {

        this.selectedFilter.set(
            active
        );

        this.loadMemberships();

    }

}