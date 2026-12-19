using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace FibroBlend.Api.Migrations
{
    /// <inheritdoc />
    public partial class EmailLogin : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // 1. Add the column empty, so the rows that already exist keep working.
            migrationBuilder.AddColumn<string>(
                name: "Email",
                table: "Users",
                type: "nvarchar(120)",
                maxLength: 120,
                nullable: true);

            // 2. Give the users that already exist their email address.
            migrationBuilder.Sql("UPDATE Users SET Email = UserName + '@gmail.com'");
            migrationBuilder.Sql("UPDATE Users SET Email = 'asmaashalapy@gmail.com' WHERE UserName = 'asmaa.shalapy'");

            // 3. Now every row has an email, so the column can be required.
            migrationBuilder.AlterColumn<string>(
                name: "Email",
                table: "Users",
                type: "nvarchar(120)",
                maxLength: 120,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(120)",
                oldMaxLength: 120,
                oldNullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Users_Email",
                table: "Users",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Users_Email",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "Email",
                table: "Users");
        }
    }
}
