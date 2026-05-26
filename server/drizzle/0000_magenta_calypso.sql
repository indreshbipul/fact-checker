CREATE TABLE "claims" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "claims_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userToken" varchar(255) NOT NULL,
	"subject" varchar(255) NOT NULL,
	"claim" text NOT NULL,
	"verdict" varchar NOT NULL,
	"sources" jsonb,
	"reasoning" text,
	"createdAt" timestamp DEFAULT now()
);
