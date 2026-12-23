import { useEffect, useRef } from "react";
import { ProviderConnectionsManager } from "#/components/features/settings/llm-profiles/provider-connections-manager";
import { AddModelsModal } from "#/components/features/settings/llm-profiles/add-models-modal";
import { useConnectionManagement } from "#/components/features/settings/llm-profiles/use-connection-management";
import { useLlmProfiles } from "#/hooks/query/use-llm-profiles";
import { useCanManageProviderConnections } from "#/hooks/use-provider-connections-availability";

interface SectionProps {
  scrollToSection: boolean;
}

function ProviderConnectionsContent({ scrollToSection }: SectionProps) {
  const { data } = useLlmProfiles();
  const { managerProps, modalProps } = useConnectionManagement(
    data?.profiles ?? [],
  );
  const section = useRef<HTMLDivElement>(null);
  // AgentsRoute remounts on navigation. Later refreshes must not steal scroll.
  const didScroll = useRef(false);
  const { isLoading } = managerProps;
  useEffect(() => {
    if (!scrollToSection || isLoading || didScroll.current || !section.current)
      return;
    section.current.scrollIntoView();
    didScroll.current = true;
  }, [scrollToSection, isLoading]);

  return (
    <div ref={section} data-testid="provider-connections-management">
      <ProviderConnectionsManager {...managerProps} />
      <AddModelsModal {...modalProps} />
    </div>
  );
}

export function ProviderConnectionsSection(props: SectionProps) {
  const available = useCanManageProviderConnections();
  return available ? <ProviderConnectionsContent {...props} /> : null;
}
