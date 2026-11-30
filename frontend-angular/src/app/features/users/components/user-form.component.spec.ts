import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { User } from '../models/user.models';
import { UserFormComponent } from './user-form.component';

const administrator: User = {
  id: 1,
  username: 'admin',
  name: 'Administrador',
  email: 'admin@example.com',
  status: 'A',
  type: 'A',
  passwordChangeRequired: false,
};

describe('UserFormComponent', () => {
  it('protege perfil e status do último administrador sem bloquear os demais dados', () => {
    TestBed.configureTestingModule({ imports: [UserFormComponent] });
    const fixture = TestBed.createComponent(UserFormComponent);
    const component = fixture.componentInstance;
    const saved = vi.fn();
    component.saved.subscribe(saved);
    fixture.componentRef.setInput('user', administrator);
    fixture.componentRef.setInput('lastAdmin', true);
    fixture.detectChanges();

    expect(component.form.controls.type.disabled).toBe(true);
    expect(component.form.controls.status.disabled).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('pelo menos um administrador ativo');

    component.form.controls.name.setValue('Nome atualizado');
    component.form.controls.email.setValue('novo@example.com');
    component.submit();

    expect(saved).toHaveBeenCalledWith({
      username: 'admin',
      name: 'Nome atualizado',
      email: 'novo@example.com',
      type: 'A',
      status: 'A',
    });

    fixture.componentRef.setInput('lastAdmin', false);
    fixture.detectChanges();
    expect(component.form.controls.type.enabled).toBe(true);
    expect(component.form.controls.status.enabled).toBe(true);
    fixture.destroy();
  });
});
