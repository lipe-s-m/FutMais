.container {
display: flex;
min-height: 100dvh;
justify-content: center;
align-items: center;
overflow-x: hidden;
width: 100%;
.content {
display: flex;
flex-direction: column;
align-items: center;
justify-content: start;
width: 92%;
max-width: 55rem;
min-height: 54rem;
gap: 2.4rem;
padding: 3rem 2.8rem;
border-radius: 2rem;

    background: rgba(109, 109, 109, 0.301);
    box-shadow: 0 6px 34px rgba(0, 0, 0, 0.219);
    backdrop-filter: blur(13px);
    -webkit-backdrop-filter: blur(13px);
    border: 1px solid rgba(148, 148, 148, 0.562);

    h1 {
      font-size: 2.4rem;
      font-weight: 600;
    }
    p {
      font-size: 1.6rem;
      text-align: center;
      color: #b8b8b8;
    }
    hr {
      width: 100%;
      border: 0.1rem solid #ffffff;
      opacity: 0.2;
      margin: 1.6rem 0;
    }
    a {
      text-decoration: none;
      color: #ffffff;
      font-weight: 600;
      &:hover {
        text-decoration: underline;
        cursor: pointer;
      }
    }

    form {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: 2rem;
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;

        label {
          font-size: 1.4rem;
        }
        input {
          &:focus {
            border-color: #f0f0f0;
            transition: border-color 0.3s ease;
          }
          &::placeholder {
            color: #d1d1d1;
          }
        }
        .warning {
          font-size: 1.2rem;
          color: #ff6b6b;
          margin-bottom: -1.4rem;
        }
        &.checkbox-group {
          flex-direction: row;
          align-items: center;

          gap: 0.8rem;
          span {
            font-size: 1.2rem;
            color: #b8b8b8;
          }
        }
      }
      input,
      button {
        padding: 1.2rem;
        font-size: 1.4rem;
        border-radius: 1rem;
        border: 1px solid rgba(148, 148, 148, 0.562);
        background-color: rgba(255, 255, 255, 0.164);
        outline: none;
        color: #ffffff;
      }
      button {
        cursor: pointer;
        background-color: rgba(255, 255, 255, 0.205);
        transition: background-color 0.3s ease, border-color 0.3s ease;
        font-size: 1.6rem;
        &:hover {
          background-color: rgba(201, 199, 199, 0.329);
          border-color: #f0f0f0;
        }
        &:disabled {
          cursor: not-allowed;
          background-color: rgba(150, 150, 150, 0.2);
          border-color: rgba(120, 120, 120, 0.4);
          color: rgba(200, 200, 200, 0.7);
        }
      }
    }

}
}

hyml

<div class="container">
  <div class="content">

    <h1>Bem vindo!</h1>
    <p>Por favor, faça login para continuar.</p>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field appearance="fill" class="full-width">
        <mat-label>Email</mat-label>
        <input matInput type="email" formControlName="email" required />
        <mat-error class="warning" *ngIf="form.controls.email.invalid && form.controls.email.touched">Email inválido</mat-error>
      </mat-form-field>
      <div class="form-group">
        <label for="password">Senha</label>
        <input type="password" id="password" formControlName="password" placeholder="SuaSenha..." required />
        <p class="warning" *ngIf="form.controls.password.invalid && form.controls.password.touched">Senha inválida</p>
      </div>
      <div class="form-group checkbox-group">
        <input type="checkbox" id="visualizarSenha" name="visualizarSenha" />
        <span>Visualizar senha</span>
      </div>
      <button type="submit" [disabled]="form.invalid">Entrar</button>
    </form>
    <hr>
    <p>Não tem uma conta? <a (click)="trocarParaRegister()">Cadastre-se</a></p>

  </div>

</div>

/_ You can add global styles to this file, and also import other style files _/
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap");

- {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  }
  // :root {
  // font-size: 62.5%;
  // }
  body {
  font-family: "Montserrat", sans-serif;

  overflow-x: hidden;
  color: #ffffff;
  }

html,
body {
height: 100%;
}
