# FibroBlend Web

The FibroBlend website: the 17 screens from the design, with a real login against a SQL Server database.

Live site: **https://fibroblend.runasp.net/**

## What is real and what is demo

| Part | State |
| --- | --- |
| Login and create account | Real. They read and write the `User` and `Patient` tables. |
| Login identifier | The email address. Only `@gmail.com` addresses are accepted. |
| Passwords | Stored as PBKDF2 hashes, never as plain text. |
| Roles | `Patient` or `Doctor` in `User.Role`. After login the app opens that side. |
| Every other screen | Demo data in `frontend/src/demoData.js`. |
| AI stage and confidence | Placeholder values. There is no model behind them yet. |

Registration rules for the password: at least 8 characters, at least one capital letter and at
least one special character. The register screen shows the three rules under the field.

Demo accounts:

- Patient: `asmaashalapy@gmail.com` / `Patient@123`
- Doctor: `omar.nabil@gmail.com` / `Doctor@123`
- Other doctors: `salma.adel@gmail.com`, `karim.fouad@gmail.com`, `nour.hamdy@gmail.com`, same password

## Folders

```
api/        ASP.NET Core 8 Web API + EF Core (Code First) + SQL Server
frontend/   React site (Vite), one stylesheet, one page per screen
```

Inside `api/`:

- `Entities/` one file per table from the ERD
- `Data/AppDbContext.cs` the tables and their relationships
- `Data/DbSeeder.cs` the demo data added on first start
- `Endpoints/AuthEndpoints.cs` the two API calls: register and login
- `Services/PasswordHasher.cs` turns a password into a hash and checks it
- `Migrations/` the EF Core migration that creates the database

Inside `frontend/src/`:

- `App.jsx` one route per screen
- `pages/` one component per screen
- `components/Layout.jsx` the dark sidebar and top bar
- `components/ui.jsx` the small shared pieces (stage chip, status badge, bar, tables)
- `styles.css` every colour and font in one place
- `demoData.js` the demo data
- `api.js` the two calls to the API

## Database

The tables are exactly the ones in the ERD:

`User`, `Patient`, `Physician`, `Follows`, `ChatMessage`, `Chat_With`, `Reviews`,
`MedicalReport`, `ExaminationResult`, `AnalysisResult`, `ConfidenceResult`, `StageResult`.

On start the API runs `db.Database.Migrate()` and then `DbSeeder.Seed(db)`, so the first
request on a new database creates the tables and the demo rows by itself.

## Run it locally

API (port 5099):

```
cd api
dotnet run
```

Front end (port 5173, forwards /api to the API):

```
cd frontend
npm install
npm run dev
```

The connection string lives in `api/appsettings.json`. Change it to your own SQL Server.

## Deploy to MonsterASP

```
cd api
dotnet publish -c Release -o ../publish
cp -r ../frontend/dist/* ../publish/wwwroot/
```

Then upload everything in `publish/` to the website over FTP. The site root is `\wwwroot`,
so the published files go there and the React files land in `wwwroot\wwwroot\`.

`appsettings.Production.json` holds the production connection string and is not in git.
