import { AssistantForm } from './AssistantForm';

export default function AssistantPage() {
  return (
    <div className="container mx-auto max-w-3xl py-16 px-4">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          AI Sales Tip Generator
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Empower your sales conversations. Enter details about a potential partner and our platform to generate a tailored sales tip instantly.
        </p>
      </div>
      <AssistantForm />
    </div>
  );
}
