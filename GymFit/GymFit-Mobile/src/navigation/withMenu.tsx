import React from 'react';
import MenuLayout from '../components/MenuLayout';
import { Role } from './tabs';

/**
 * Encaixa PhoneFrame + menu inferior em volta de uma tela. Assim as telas só se
 * preocupam com o próprio conteúdo e nenhuma delas precisa importar o BottomMenu.
 */
export default function withMenu(Screen: React.ComponentType<any>, role: Role, active: string) {
  function TelaComMenu(props: any) {
    return (
      <MenuLayout role={role} active={active}>
        <Screen {...props} />
      </MenuLayout>
    );
  }
  TelaComMenu.displayName = `withMenu(${active})`;
  return TelaComMenu;
}
