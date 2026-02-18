import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

const roles = [
  {
    title: "Manager",
    body: "The operator. Defines scope, approves phases, and keeps delivery on track.",
  },
  {
    title: "Chief",
    body: "Policy and safety guardrails. Ensures requirements, risks, and decisions are explicit.",
  },
  {
    title: "Workers",
    body: "Executors. Build, test, and ship with crisp artifacts and status updates.",
  },
];

const phases = ["Intake", "Design", "Build", "Verify", "Release"];

const artifacts = [
  "PRD.md (goal + scope)",
  "TYPE.txt (project type)",
  "UI.md + design/<ticket>/*",
  "PR link file (results/<ticket>.developer_pr.md)",
];

const notifications = [
  "Phase advanced: Intake → Design → Build",
  "Worker started a task",
  "All work complete — ready for review",
  "Project complete + hub link",
];

const checklist = [
  "Create a task file with slug + requirements",
  "Attach PRD/UI/COPY to /spec",
  "Assign the worker and run the task",
  "Review PR + approve release",
];

type AppProps = {
  mode: "light" | "dark";
  onToggle: () => void;
};

export default function App({ mode, onToggle }: AppProps) {
  return (
    <Box sx={{ background: "var(--color-paper)", minHeight: "100vh" }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)" }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            AI Office
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Stack direction="row" spacing={2} sx={{ display: { xs: "none", md: "flex" } }}>
              {["what", "roles", "flow", "artifacts", "start"].map((item) => (
                <Button key={item} href={`#${item}`} size="small">
                  {item}
                </Button>
              ))}
            </Stack>
            <Button variant="outlined" onClick={onToggle} size="small">
              {mode === "dark" ? "Light mode" : "Dark mode"}
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h1" gutterBottom>
                AI Office
              </Typography>
              <Typography variant="body1" sx={{ maxWidth: 640 }}>
                A structured system for shipping projects with clear roles, phases, and artifacts.
                Everyone knows what “done” means: a PR, a build, and a hub link.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3 }}>
                <Button variant="contained" href="#start">
                  Start a project
                </Button>
                <Button variant="outlined" href="#flow">
                  See how it works
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}>
              <Card sx={{ p: 3, background: "var(--color-surface)" }}>
                <Typography variant="h3">Quick summary</Typography>
                <Stack spacing={1.5} sx={{ mt: 2 }}>
                  <Typography variant="body2">• Roles: Manager, Chief, Workers</Typography>
                  <Typography variant="body2">• Phases: Intake → Release</Typography>
                  <Typography variant="body2">• Artifacts: PRD, UI, PR link</Typography>
                  <Typography variant="body2">• Deploy: /&lt;slug&gt;/ on hub</Typography>
                </Stack>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Stack spacing={8}>
          <Box id="what">
            <Typography variant="h2" gutterBottom>
              What it is
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 720 }}>
              AI Office is a minimal, calm operating layer that turns a project brief into shipped
              work. It defines who does what, tracks phases, and enforces artifacts that make review
              and release predictable.
            </Typography>
          </Box>

          <Box id="roles">
            <Typography variant="h2" gutterBottom>
              The roles
            </Typography>
            <Grid container spacing={3}>
              {roles.map((role) => (
                <Grid item xs={12} md={4} key={role.title}>
                  <Card sx={{ height: "100%", background: "var(--color-surface)" }}>
                    <CardContent>
                      <Typography variant="h3">{role.title}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {role.body}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box id="flow">
            <Typography variant="h2" gutterBottom>
              Phase flow
            </Typography>
            <Grid container spacing={2}>
              {phases.map((phase, index) => (
                <Grid item xs={12} md={2.4} key={phase}>
                  <Card sx={{ p: 2, height: "100%", background: "var(--color-surface)" }}>
                    <Chip label={`Step ${index + 1}`} size="small" color="primary" />
                    <Typography variant="h3" sx={{ mt: 1 }}>
                      {phase}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {index === 0 && "Capture goals, scope, and risks."}
                      {index === 1 && "Define UI, copy, and structure."}
                      {index === 2 && "Build the implementation."}
                      {index === 3 && "Verify, test, and review."}
                      {index === 4 && "Publish to the hub."}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box id="artifacts">
            <Typography variant="h2" gutterBottom>
              Artifacts & gates
            </Typography>
            <Grid container spacing={2}>
              {artifacts.map((item) => (
                <Grid item xs={12} md={6} key={item}>
                  <Card sx={{ p: 2, background: "var(--color-surface)" }}>
                    <Typography variant="body2">{item}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography variant="h2" gutterBottom>
              Deployment on the Mac mini hub
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 720 }}>
              Each project is published to the Tailscale hub under a path-per-project slug, e.g.
              <strong> /ai-office/</strong>. Builds are served from dist/index.html for quick access
              and review.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h2" gutterBottom>
              Notifications you’ll receive
            </Typography>
            <Stack spacing={1.5}>
              {notifications.map((note) => (
                <Typography key={note} variant="body2">
                  • {note}
                </Typography>
              ))}
            </Stack>
          </Box>

          <Box id="start">
            <Typography variant="h2" gutterBottom>
              How to start a project
            </Typography>
            <Stack spacing={1.5}>
              {checklist.map((item) => (
                <Typography key={item} variant="body2">
                  □ {item}
                </Typography>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography variant="h2" gutterBottom>
              How to request changes
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 720 }}>
              Use <strong>new-change.sh</strong> to request updates. It creates a new task file and
              resets the phase to Design so changes are tracked cleanly.
            </Typography>
          </Box>
        </Stack>
      </Container>

      <Divider />
      <Box sx={{ background: "var(--color-surface)", py: 4 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
            <Typography variant="body2">© 2026 AI Office</Typography>
            <Typography variant="body2">Repo: github.com/rem-codes-labs/ai-office</Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
