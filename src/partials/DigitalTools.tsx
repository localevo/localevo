import './DigitalTools.css';

type Tool = { name: string; href: string; logo: string; description: string };

export const DigitalTools = ({ rows }: { rows: readonly (readonly Tool[])[] }) => (
  <table className="digital-tools mx-auto w-full max-w-[860px] table-fixed border-collapse">
    <tbody>
      {rows.map((row) => (
        <tr key={row[0]?.name}>
          {row.map(({ name, href, logo, description }) => (
            <td className="border-2 border-slate-700" key={name}>
              <div className="flex flex-col gap-3 text-center">
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <img
                    src={`/assets/images/${logo}`}
                    loading="lazy"
                    alt={name}
                    width={64}
                    height={64}
                  />
                </a>
                <p className="text-[13px] font-normal leading-[1.35] text-gray-300 [overflow-wrap:anywhere]">
                  {description}
                </p>
              </div>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);
