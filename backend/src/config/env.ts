import "dotenv/config";
import z from "zod";

const schema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(4000),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(32, "JWT TOKEN must be atleast 32 characters"),
    JWT_EXPIRES_IN: z.string().default("7d"),
    FRONTEND_ORIGIN: z.url(),
});


const parsed = schema.safeParse(process.env);

if(!parsed.success){
    console.error("Invalid environment configuration:\n", z.prettifyError(parsed.error));
    process.exit(1);
}
export const env = parsed.data;
export const isProd = env.NODE_ENV === "production";