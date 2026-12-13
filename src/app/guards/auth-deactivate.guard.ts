import { CanDeactivateFn } from '@angular/router';



export interface Deactivate 
{
  canExit: () => boolean;

}

export const authDeactivateGuard: CanDeactivateFn<Deactivate> = 
(component, currentRoute, currentState, nextState) => {
  return component.canExit();
};
