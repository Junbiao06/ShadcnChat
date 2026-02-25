import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CustomCode from "./CustomCode";
import CustomPre from "./CustomPre";
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableCell,
} from "../ui/table";

const CustomMarkdownText = ({ text }: { text: string }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: (props) => (
          <h1 className="text-4xl font-bold mt-6 mb-4" {...props} />
        ),
        h2: (props) => (
          <h2 className="text-3xl font-bold mt-5 mb-3" {...props} />
        ),
        h3: (props) => (
          <h3 className="text-2xl font-bold mt-4 mb-2" {...props} />
        ),
        p: (props) => <p className="mb-4 leading-relaxed" {...props} />,
        ul: (props) => <ul className="list-disc pl-5 mb-4" {...props} />,
        ol: (props) => <ol className="list-decimal pl-5 mb-4" {...props} />,
        li: (props) => <li className="mb-1" {...props} />,
        code: CustomCode,
        pre: CustomPre,
        blockquote: (props) => (
          <blockquote
            className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-4"
            {...props}
          />
        ),
        a: (props) => (
          <a
            className="text-blue-600 dark:text-blue-400 hover:underline"
            {...props}
          />
        ),
        strong: (props) => <strong className="font-bold" {...props} />,
        em: (props) => <em className="italic" {...props} />,

        table: ({ children }) => (
          <div className="overflow-x-auto my-6">
            <Table className="min-w-full">
              <TableCaption className="font-playwrite">
                Powered by Shadcn for a clean design.
              </TableCaption>
              {children}
            </Table>
          </div>
        ),
        thead: ({ children }) => <TableHeader>{children}</TableHeader>,
        tr: ({ children }) => <TableRow>{children}</TableRow>,
        th: ({ children }) => <TableHead>{children}</TableHead>,
        td: ({ children }) => <TableCell>{children}</TableCell>,
      }}
    >
      {text}
    </ReactMarkdown>
  );
};

export default CustomMarkdownText;
