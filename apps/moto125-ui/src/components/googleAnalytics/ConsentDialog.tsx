"use client";

import {
  Box,
  Button,
  Dialog,
  DialogHeader,
  DialogSection,
  Grid,
  Heading,
  Image,
  Overlay,
  Text,
} from "@moto125/ui";
import { useConsentDialog } from "./useConsentDialog";

const CONSENT_CATEGORIES = [
  {
    title: "Necesarias",
    description:
      "Esenciales para el funcionamiento básico. No se usan con fines publicitarios.",
  },
  {
    title: "Analítica (GA4)",
    description:
      "Nos ayuda a entender qué contenidos funcionan mejor para seguir mejorando.",
  },
  {
    title: "Publicidad",
    description:
      "Personalización de anuncios y medición de campañas (opcional).",
  },
];

export default function ConsentDialog({
  gaId,
  cookieName = "m125-consent",
  denyTtlHours = 12,
  grantTtlDays = 180,
  logoSrc,
  brandName = "moto125.cc",
  privacyHref,
}: {
  gaId: string;
  cookieName?: string;
  denyTtlHours?: number;
  grantTtlDays?: number;
  logoSrc?: string;
  brandName?: string;
  privacyHref?: string;
}) {
  const { open, acceptAnalytics, acceptAll, denyAll } = useConsentDialog({
    gaId,
    cookieName,
    denyTtlHours,
    grantTtlDays,
  });

  return (
    <>
      <Overlay variant="backdrop" open={open} onClose={denyAll} aria-hidden />
      <Dialog
        open={open}
        onClose={denyAll}
        placement="center"
        size="lg"
        aria-labelledby="consent-title"
        aria-describedby="consent-description"
      >
        <DialogHeader
          leading={
            logoSrc ? (
              <Box mb="sm">
                <Image
                  src={logoSrc}
                  alt={brandName}
                  fit="contain"
                  boxHeight="sm"
                  boxWidth="auto"
                  reveal={false}
                />
              </Box>
            ) : null
          }
          title={`¿Nos ayudas a mejorar ${brandName}?`}
          titleId="consent-title"
          onClose={denyAll}
          closeLabel="Cerrar y continuar sin aceptar"
        />
        <DialogSection variant="body">
          <Text variant="caption" tone="default" id="consent-description">
            Usamos cookies para medir el uso del sitio y, opcionalmente, para
            publicidad. Sin tu permiso, no activamos analítica ni publicidad.
            Puedes cambiar tu elección en cualquier momento desde “Preferencias
            de cookies” en el pie de página.
          </Text>
          <Box my="md">
            <Grid columns={1} columnsSm={3} gap="sm">
              {CONSENT_CATEGORIES.map(({ title, description }) => (
                <Box key={title} border="default" rounded="lg" p="md">
                  <Heading level={3} appearance="rowTitle">
                    {title}
                  </Heading>
                  <Text variant="meta" mt="xs" mb="none">
                    {description}
                  </Text>
                </Box>
              ))}
            </Grid>
          </Box>
          <Text variant="meta" mb="none">
            Más información en nuestra{" "}
            <Text
              component="a"
              variant="meta"
              tone="primary"
              href={privacyHref}
              underline="always"
            >
              Política de privacidad
            </Text>
            .
          </Text>
        </DialogSection>
        <DialogSection variant="footer">
          <Grid columns={1} columnsSm={3} gap="sm">
            <Button color="default" onClick={denyAll}>
              Continuar sin aceptar
            </Button>
            <Button
              variant="outlined"
              color="default"
              onClick={acceptAnalytics}
            >
              Solo analítica
            </Button>
            <Button onClick={acceptAll}>Aceptar todo</Button>
          </Grid>
        </DialogSection>
      </Dialog>
    </>
  );
}
