import type { ToolDef } from "../types/index.js";

import { dnsTools } from "../dns/index.js";
import { dnssecTools } from "../dnssec/index.js";
import { emailTools } from "../email/index.js";
import { hijackTools } from "../hijack/index.js";
import { tunnelTools } from "../tunnel/index.js";
import { ctTools } from "../ct/index.js";
import { domainTools } from "../domain/index.js";
import { typoTools } from "../typo/index.js";
import { blocklistTools } from "../blocklist/index.js";
import { infraTools } from "../infra/index.js";
import { privacyTools } from "../privacy/index.js";
import { threatTools } from "../threat/index.js";
import { reportTools } from "../report/index.js";

export const allTools: ToolDef[] = [
  ...dnsTools,
  ...dnssecTools,
  ...emailTools,
  ...hijackTools,
  ...tunnelTools,
  ...ctTools,
  ...domainTools,
  ...typoTools,
  ...blocklistTools,
  ...infraTools,
  ...privacyTools,
  ...threatTools,
  ...reportTools,
];
