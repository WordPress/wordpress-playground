<?php

function check_output($command, $expected, $input = '') {
    $process = proc_open($command, [
        0 => ['pipe', 'r'],
        1 => ['pipe', 'w'],
        2 => ['pipe', 'w'],
    ], $pipes);
    if (!is_resource($process)) {
        throw new RuntimeException('Could not start child process');
    }

    fwrite($pipes[0], $input);
    fclose($pipes[0]);
    $output = stream_get_contents($pipes[1]);
    fclose($pipes[1]);
    $errors = stream_get_contents($pipes[2]);
    fclose($pipes[2]);
    $status = proc_close($process);
    if ($status !== 0 || $output !== $expected || $errors !== '') {
        throw new RuntimeException("Unexpected child output (exit $status, stderr: $errors): " . var_export($output, true));
    }
}

check_output('node -e "process.stdout.write(process.argv[1])" "two words"', 'two words');

$args = ['two words', '', "Jan's file"];
check_output(
    array_merge(['node', '-e', 'process.stdout.write(JSON.stringify(process.argv.slice(1)))', '--'], $args),
    json_encode($args)
);

check_output(['node'], 'hello', 'process.stdout.write("hello")');

echo "proc_open test passed!\n";
