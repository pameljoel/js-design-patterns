import PatternDetail from "../PatternDetail";
import { patternsData, Pattern } from "../patternsData";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageProps } from "@/.next/types/app/page";
import Layout from "../../components/Layout";

export default async function PatternPage({ params }: PageProps) {
  const resolvedParams = params ? await params : {};
  const pattern = resolvedParams.pattern ?? "";
  const patternObj = patternsData.find(
    (p: Pattern) => p.name.toLowerCase().replace(/\s+/g, "-") === pattern
  );
  if (!patternObj) return notFound();
  return (
    <Layout activePattern={pattern}>
      <PatternDetail pattern={patternObj} />
    </Layout>
  );
}

export const dynamicParams = true;
