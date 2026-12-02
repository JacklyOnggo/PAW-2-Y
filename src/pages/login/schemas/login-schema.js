
import { z } from "zod";

// Schema validasi login
const loginSchema = z.object({
  name: z.string().trim().min(3, "nama minimal 3 karakter"),
  email: z.email(),  
  password: z.string().min(8, "password minimal 8 karakter"),
}) 

export default loginSchema;
