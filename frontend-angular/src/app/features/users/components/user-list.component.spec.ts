import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { User } from '../models/user.models';
import { UserListComponent } from './user-list.component';

const administrator: User = {
  id: 1,
  username: 'admin',
  name: 'Administrador',
  status: 'A',
  type: 'A',
  passwordChangeRequired: false,
};

const regularUser: User = {
  ...administrator,
  id: 2,
  username: 'consumidor',
  type: 'U',
};

describe('UserListComponent', () => {
  it('desabilita a exclusão apenas para o último administrador ativo', () => {
    TestBed.configureTestingModule({ imports: [UserListComponent] });
    const fixture = TestBed.createComponent(UserListComponent);
    fixture.componentRef.setInput('users', [administrator, regularUser]);
    fixture.componentRef.setInput('lastAdminId', administrator.id);
    fixture.detectChanges();

    const deleteButtons = fixture.nativeElement.querySelectorAll('button[color="warn"]') as NodeListOf<HTMLButtonElement>;
    expect(deleteButtons).toHaveLength(2);
    expect(deleteButtons[0].disabled).toBe(true);
    expect(deleteButtons[1].disabled).toBe(false);
    expect(fixture.componentInstance.isLastAdministrator(administrator)).toBe(true);
    expect(fixture.componentInstance.isLastAdministrator(regularUser)).toBe(false);
    fixture.destroy();
  });
});
